/**
 * Types for the headless Nexus payments client.
 *
 * The client is transport-agnostic: it takes a `send` function and speaks the
 * same `anx.marketplace.*` / `anx.subscription.*` commands the portal uses, so
 * desktop, the Nexus app, and OAuth apps share one implementation.
 */
type NexusPaymentSend = (command: string, payload?: Record<string, unknown>, opts?: {
    requestId?: string;
    idempotencyKey?: string;
}) => Promise<unknown>;
interface NexusOfferPriceTier {
    tier: string;
    currency: string;
    amountMinor: number;
    cadence?: 'ONE_TIME' | 'PREPAY' | 'MONTHLY' | 'QUARTERLY' | 'YEARLY' | string;
}
interface NexusOffer {
    offerId: string;
    slug?: string;
    title?: string;
    descriptionMd?: string;
    subscriptionTypeId?: string;
    billingModel?: 'subscription' | 'prepaid_credits' | 'payg_wallet' | 'byok' | string;
    resellerOrgId?: string;
    resellerMode?: 'integration' | 'native' | string;
    paymentRouting?: 'anx_managed' | 'reseller_stripe' | 'either' | string;
    priceTiers?: NexusOfferPriceTier[];
    paymentConfig?: {
        enableWalletPayment?: boolean;
        enableStripePayment?: boolean;
        sellerReceiveWalletId?: string;
        stripeConnectAccountId?: string;
    };
    status?: string;
    [key: string]: unknown;
}
interface NexusCheckoutQuote {
    price?: {
        displayAmountMinor: number;
        currency: string;
        basis?: 'gross' | 'net';
        grossAmountMinor?: number;
    };
    withdrawal?: {
        required: boolean;
        text?: Record<string, string>;
    };
    billingMode?: string;
    liveBilled?: boolean;
    realTransactionNotice?: string;
    stripePublishableKey?: string;
    [key: string]: unknown;
}
interface NexusPurchaseInput {
    offerId: string;
    subscriberType: 'USER' | 'ORG' | 'ASSET';
    subscriberId: string;
    regionCode?: string;
    paymentRoutingOverride?: 'anx_managed' | 'reseller_stripe' | 'either';
    creditPreferences?: {
        minBalanceMinor?: number;
        autoTopUpMinor?: number;
    };
    withdrawalWaiver?: unknown;
    payerOrgId?: string;
    sandboxRiskAccepted?: boolean;
    realTransactionAcknowledged?: boolean;
    consentVersion?: string;
    fxQuoteId?: string;
    [key: string]: unknown;
}
interface NexusPurchaseResult {
    subscription?: {
        _id: string;
        [key: string]: unknown;
    };
    clientSecret?: string;
    paymentIntentId?: string;
    status?: string;
    checkoutMode?: 'stripe' | 'wallet' | string;
    checkout?: {
        planMinor?: number;
        creditLoadMinor?: number;
        totalMinor?: number;
        currency?: string;
        anxFeeMinor?: number;
        buyerTotalMinor?: number;
    };
    [key: string]: unknown;
}
interface NexusCreditTopUpInput {
    subscriptionId: string;
    units?: number;
    amountMinor?: number;
    rail: 'wallet' | 'stripe';
    idempotencyKey: string;
    walletId?: string;
    realTransactionAcknowledged?: boolean;
    consentVersion?: string;
}
interface NexusStripeReturn {
    paymentIntentId: string;
    subscriptionId?: string;
    status: string;
}

/**
 * Headless Nexus payments client.
 *
 * Wraps the marketplace/credits commands behind a small, typed surface so a
 * "pay / buy" button does not need to know command names or envelope shapes.
 * The `send` function is the caller's transport: `NexusClient.send`, the
 * portal's `executeCommand`, or a test double.
 */

declare class NexusPaymentsError extends Error {
    readonly code: string;
    readonly httpStatus: number;
    /** Present when the command needs SCA (202); retry after `verify-2fa`. */
    readonly authRequestId?: string;
    constructor(message: string, code: string, httpStatus: number, authRequestId?: string);
}
interface NexusPaymentsClient {
    /** Public catalog (or the reseller's own offers when scoped). */
    listOffers(params?: Record<string, unknown>): Promise<NexusOffer[]>;
    getOffer(offerId: string): Promise<NexusOffer>;
    /** Price an offer for a buyer (VAT split, waiver wording, publishable key). */
    quote(params: {
        offerId: string;
        subscriberType: string;
        subscriberId: string;
        creditPreferences?: {
            minBalanceMinor?: number;
            autoTopUpMinor?: number;
        };
    }): Promise<NexusCheckoutQuote>;
    /**
     * Start a purchase. On the Stripe rail the result carries `clientSecret` for
     * the Payment Element; on the wallet rail it may need SCA (thrown as
     * `NexusPaymentsError` with `authRequestId`).
     */
    purchase(input: NexusPurchaseInput): Promise<NexusPurchaseResult>;
    /** Finalise a Stripe purchase after the Payment Element confirms. */
    confirmStripePayment(params: {
        subscriptionId: string;
        subscriberType: string;
        stripePaymentIntentId: string;
    }): Promise<unknown>;
    topUpCredits(input: NexusCreditTopUpInput): Promise<unknown>;
    getCreditBalance(subscriptionId: string): Promise<unknown>;
    listSubscriptions(params?: Record<string, unknown>): Promise<unknown>;
}
declare function createNexusPaymentsClient(opts: {
    send: NexusPaymentSend;
}): NexusPaymentsClient;

/**
 * Stripe Payment Element helper for web and Electron renderers.
 *
 * The Payment Element is what makes Wero, SEPA, Klarna, iDEAL and Bancontact
 * appear next to cards. A card-only element would hide them, so this helper
 * deliberately mounts `payment`, not `card`.
 *
 * React Native has no DOM: use the headless client there and a WebView (or the
 * native Stripe SDK) for the element itself.
 */
interface StripePaymentIntentLike {
    id: string;
    status: string;
    metadata?: Record<string, string>;
}
interface StripeElementLike {
    mount(container: HTMLElement | string): void;
    destroy(): void;
}
interface StripeElementsLike {
    create(type: 'payment', options?: Record<string, unknown>): StripeElementLike;
}
interface StripeLike {
    elements(opts?: {
        clientSecret?: string;
    }): StripeElementsLike;
    confirmPayment(opts: {
        elements: StripeElementsLike;
        confirmParams?: {
            return_url?: string;
        };
        redirect?: 'always' | 'if_required';
    }): Promise<{
        error?: {
            message?: string;
        };
        paymentIntent?: StripePaymentIntentLike;
    }>;
    retrievePaymentIntent(clientSecret: string): Promise<{
        paymentIntent?: StripePaymentIntentLike;
    }>;
}
interface MountedStripePaymentElement {
    elements: StripeElementsLike;
    element: StripeElementLike;
    /** Confirm; for redirect methods (Wero) the browser navigates to `returnUrl`. */
    confirm(returnUrl?: string): Promise<{
        error?: {
            message?: string;
        };
        paymentIntent?: StripePaymentIntentLike;
    }>;
    destroy(): void;
}
declare function mountStripePaymentElement(opts: {
    stripe: StripeLike;
    clientSecret: string;
    container: HTMLElement | string;
    options?: Record<string, unknown>;
}): MountedStripePaymentElement;
/**
 * Read the Stripe return query (`?payment_intent=…&payment_intent_client_secret=…`)
 * and resolve the subscription id from the PaymentIntent metadata (`order_id`).
 */
declare function handleStripeReturn(opts: {
    stripe: StripeLike;
    query: Record<string, string | string[] | null | undefined>;
}): Promise<{
    paymentIntentId: string;
    subscriptionId?: string;
    status: string;
} | null>;

export { type MountedStripePaymentElement, type NexusCheckoutQuote, type NexusCreditTopUpInput, type NexusOffer, type NexusOfferPriceTier, type NexusPaymentSend, type NexusPaymentsClient, NexusPaymentsError, type NexusPurchaseInput, type NexusPurchaseResult, type NexusStripeReturn, type StripeElementLike, type StripeElementsLike, type StripeLike, type StripePaymentIntentLike, createNexusPaymentsClient, handleStripeReturn, mountStripePaymentElement };
