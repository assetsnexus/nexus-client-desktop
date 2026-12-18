/**
 * Settings → Billing.
 *
 * A minimal, headless checkout surface for the desktop app. The portal is the
 * canonical marketplace UI; this section exists so a desktop user can buy an
 * offer (AI plan, storage, app subscription) or top up credits without leaving
 * the app.
 *
 * The flow is the same one the portal uses, through the shared
 * `@nexus/payments-core` SDK:
 *   quote → purchase → Stripe Payment Element → confirm → finalise.
 *
 * Wero is a one-time method. A recurring plan renews with a saved card or SEPA,
 * so the server excludes Wero for renewals; the copy below tells the user that
 * a one-time method means a manual action each period.
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  createNexusPaymentsClient,
  mountStripePaymentElement,
  type MountedStripePaymentElement,
  type NexusOffer,
  type NexusPaymentsClient,
  type NexusPurchaseResult,
  type StripeLike,
} from '@nexus/payments-core';
import { bridge } from '../../bridge.js';
import { useI18n } from '../../i18n/index.js';
import { createDesktopCommandClient, type DesktopIdentity } from './desktopCommandClient.js';
import {
  SectionCard,
  settingsButton,
  settingsGhostButton,
  settingsMuted,
  settingsRow,
} from './settings-ui.js';

const STRIPE_JS_URL = 'https://js.stripe.com/v3/';

type StripeFactory = (publishableKey: string) => StripeLike;

/** Load Stripe.js once; the CSP allows `js.stripe.com`. */
function loadStripeJs(): Promise<StripeFactory> {
  const existing = (window as unknown as { Stripe?: StripeFactory }).Stripe;
  if (existing) return Promise.resolve(existing);
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = STRIPE_JS_URL;
    script.async = true;
    script.onload = () => {
      const stripe = (window as unknown as { Stripe?: StripeFactory }).Stripe;
      if (stripe) resolve(stripe);
      else reject(new Error('Stripe.js loaded without a Stripe factory'));
    };
    script.onerror = () => reject(new Error('Failed to load Stripe.js'));
    document.head.appendChild(script);
  });
}

function formatMinor(amountMinor: number, currency: string): string {
  try {
    return new Intl.NumberFormat(undefined, { style: 'currency', currency }).format(
      amountMinor / 100,
    );
  } catch {
    return `${(amountMinor / 100).toFixed(2)} ${currency}`;
  }
}

type Subscriber = { type: 'USER' | 'ORG'; id: string };

export function BillingSection() {
  const { t } = useI18n();
  const [payments, setPayments] = useState<NexusPaymentsClient | null>(null);
  const [subscriber, setSubscriber] = useState<Subscriber | null>(null);
  const [offers, setOffers] = useState<NexusOffer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyOfferId, setBusyOfferId] = useState<string | null>(null);
  const [checkout, setCheckout] = useState<{
    offer: NexusOffer;
    purchase: NexusPurchaseResult;
    publishableKey: string;
  } | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const elementRef = useRef<HTMLDivElement | null>(null);
  const mountedRef = useRef<MountedStripePaymentElement | null>(null);

  // Build the payments client from the active session.
  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const [connection, auth] = await Promise.all([
          bridge.getConnectionConfig(),
          bridge.getAuthState(),
        ]);
        if (cancelled) return;
        if (auth.status !== 'signed_in') {
          setError(t('settings.billing.signInRequired'));
          setLoading(false);
          return;
        }
        const identity: DesktopIdentity = {
          token: auth.token,
          userId: auth.identity.userId ?? null,
          orgId: auth.identity.orgId ?? null,
          role: auth.identity.role ?? null,
          deviceId: auth.identity.deviceId ?? null,
        };
        const commandClient = createDesktopCommandClient({
          apiBaseUrl: connection.regionUrl,
          identity,
        });
        const client = createNexusPaymentsClient({ send: commandClient.send });
        setPayments(client);
        // A user buys for themselves; an org member buys for the org when the
        // session carries an org id. The command validates the caller anyway.
        setSubscriber(
          auth.identity.orgId
            ? { type: 'ORG', id: auth.identity.orgId }
            : auth.identity.userId
              ? { type: 'USER', id: auth.identity.userId }
              : null,
        );
        const list = await client.listOffers();
        if (!cancelled) setOffers(list);
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : String(err));
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [t]);

  // Mount the Payment Element when a checkout starts.
  useEffect(() => {
    if (!checkout || !elementRef.current) return;
    let cancelled = false;
    void (async () => {
      try {
        const stripeFactory = await loadStripeJs();
        if (cancelled || !elementRef.current) return;
        const stripe = stripeFactory(checkout.publishableKey);
        mountedRef.current = mountStripePaymentElement({
          stripe,
          clientSecret: checkout.purchase.clientSecret ?? '',
          container: elementRef.current,
        });
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : String(err));
      }
    })();
    return () => {
      cancelled = true;
      mountedRef.current?.destroy();
      mountedRef.current = null;
    };
  }, [checkout]);

  const startCheckout = useCallback(
    async (offer: NexusOffer) => {
      if (!payments || !subscriber) return;
      setBusyOfferId(offer.offerId);
      setError(null);
      setStatus(null);
      try {
        const quote = await payments.quote({
          offerId: offer.offerId,
          subscriberType: subscriber.type,
          subscriberId: subscriber.id,
        });
        const purchase = await payments.purchase({
          offerId: offer.offerId,
          subscriberType: subscriber.type,
          subscriberId: subscriber.id,
        });
        if (!purchase.clientSecret) {
          setStatus(t('settings.billing.walletCompleted'));
          return;
        }
        setCheckout({
          offer,
          purchase,
          publishableKey: quote.stripePublishableKey ?? '',
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : String(err));
      } finally {
        setBusyOfferId(null);
      }
    },
    [payments, subscriber, t],
  );

  const confirmCheckout = useCallback(async () => {
    if (!payments || !checkout || !mountedRef.current) return;
    setBusyOfferId(checkout.offer.offerId);
    setError(null);
    try {
      const result = await mountedRef.current.confirm();
      if (result.error) {
        setError(result.error.message ?? t('settings.billing.paymentFailed'));
        return;
      }
      const subscriptionId = checkout.purchase.subscription?._id;
      if (subscriptionId && result.paymentIntent?.id && subscriber) {
        await payments.confirmStripePayment({
          subscriptionId,
          subscriberType: subscriber.type,
          stripePaymentIntentId: result.paymentIntent.id,
        });
      }
      setStatus(t('settings.billing.paymentSucceeded'));
      setCheckout(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setBusyOfferId(null);
    }
  }, [payments, checkout, subscriber, t]);

  return (
    <SectionCard title={t('settings.billing.title')} help={t('settings.billing.help')}>
      {loading ? <p style={settingsMuted}>{t('settings.loading')}</p> : null}
      {error ? <p style={{ ...settingsMuted, color: 'var(--nx-error, #f2a1a1)' }}>{error}</p> : null}
      {status ? <p style={{ ...settingsMuted, color: 'var(--nx-success, #4ade80)' }}>{status}</p> : null}

      {!loading && !offers.length && !error ? (
        <p style={settingsMuted}>{t('settings.billing.empty')}</p>
      ) : null}

      {offers.map((offer) => {
        const tier = offer.priceTiers?.[0];
        const recurring = Boolean(tier?.cadence && tier.cadence !== 'ONE_TIME');
        return (
          <div key={offer.offerId} style={settingsRow}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2, flex: 1 }}>
              <strong style={{ fontSize: 13 }}>{offer.title ?? offer.offerId}</strong>
              {tier ? (
                <span style={settingsMuted}>
                  {formatMinor(tier.amountMinor, tier.currency)}
                  {tier.cadence ? ` · ${tier.cadence}` : ''}
                </span>
              ) : null}
              {recurring ? (
                <span style={settingsMuted}>{t('settings.billing.recurringNote')}</span>
              ) : (
                <span style={settingsMuted}>{t('settings.billing.oneTimeNote')}</span>
              )}
            </div>
            <button
              type="button"
              style={settingsButton}
              disabled={!subscriber || busyOfferId === offer.offerId}
              onClick={() => void startCheckout(offer)}
            >
              {busyOfferId === offer.offerId ? t('settings.billing.working') : t('settings.billing.buy')}
            </button>
          </div>
        );
      })}

      {checkout ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 8 }}>
          <strong style={{ fontSize: 13 }}>
            {t('settings.billing.payFor', { title: checkout.offer.title ?? checkout.offer.offerId })}
          </strong>
          <div ref={elementRef} style={{ minHeight: 120 }} />
          <div style={{ display: 'flex', gap: 10 }}>
            <button
              type="button"
              style={settingsButton}
              disabled={busyOfferId === checkout.offer.offerId}
              onClick={() => void confirmCheckout()}
            >
              {busyOfferId === checkout.offer.offerId
                ? t('settings.billing.working')
                : t('settings.billing.pay')}
            </button>
            <button
              type="button"
              style={settingsGhostButton}
              onClick={() => setCheckout(null)}
            >
              {t('settings.billing.cancel')}
            </button>
          </div>
        </div>
      ) : null}
    </SectionCard>
  );
}
