"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  NexusPaymentsError: () => NexusPaymentsError,
  createNexusPaymentsClient: () => createNexusPaymentsClient,
  handleStripeReturn: () => handleStripeReturn,
  mountStripePaymentElement: () => mountStripePaymentElement
});
module.exports = __toCommonJS(index_exports);

// src/client.ts
var OFFER_LIST = "anx.marketplace.offer.list";
var OFFER_GET = "anx.marketplace.offer.get";
var CHECKOUT_QUOTE = "anx.marketplace.checkout.quote";
var PURCHASE = "anx.marketplace.subscription.purchase";
var CONFIRM = "anx.subscription.process-payment";
var CREDIT_TOPUP = "anx.subscription.credits.topup";
var CREDIT_BALANCE = "anx.subscription.credits.balance.get";
var SUBSCRIPTION_LIST = "anx.marketplace.subscription.list";
var NexusPaymentsError = class extends Error {
  constructor(message, code, httpStatus, authRequestId) {
    super(message);
    this.name = "NexusPaymentsError";
    this.code = code;
    this.httpStatus = httpStatus;
    this.authRequestId = authRequestId;
  }
};
function unwrap(row) {
  if (row && typeof row === "object" && "ok" in row) {
    if (row.ok) return row.data ?? row.response?.responseObject;
    if (row.kind === "sca_required") {
      throw new NexusPaymentsError(
        "Strong customer authentication is required for this payment.",
        "SCA_REQUIRED",
        202,
        row.authRequestId ?? void 0
      );
    }
    const err = row.error || {};
    throw new NexusPaymentsError(
      err.message || "Payment request failed",
      err.code || "PAYMENT_FAILED",
      row.response?.responseCode ?? (row.kind === "rate_limited" ? 429 : 400)
    );
  }
  if (row && typeof row === "object" && "responseCode" in row) {
    if (row.responseCode === 200) return row.responseObject ?? row.data;
    if (row.responseCode === 202) {
      const authRequestId = row.responseObject?.authRequestId ?? row.errorObjects?.[0]?.details?.authRequestId;
      throw new NexusPaymentsError(
        "Strong customer authentication is required for this payment.",
        "SCA_REQUIRED",
        202,
        authRequestId
      );
    }
    const err = row.errorObjects?.[0] || {};
    throw new NexusPaymentsError(
      err.message || "Payment request failed",
      err.code || "PAYMENT_FAILED",
      row.responseCode,
      err.details?.authRequestId
    );
  }
  return row;
}
function createNexusPaymentsClient(opts) {
  const { send } = opts;
  return {
    async listOffers(params = {}) {
      const body = unwrap(await send(OFFER_LIST, params));
      return body?.offers || body?.items || body || [];
    },
    async getOffer(offerId) {
      const body = unwrap(await send(OFFER_GET, { offerId }));
      return body?.offer || body;
    },
    async quote(params) {
      return unwrap(await send(CHECKOUT_QUOTE, params));
    },
    async purchase(input) {
      return unwrap(await send(PURCHASE, input));
    },
    async confirmStripePayment(params) {
      return unwrap(
        await send(CONFIRM, {
          id: params.subscriptionId,
          subscriberType: params.subscriberType,
          stripePaymentIntentId: params.stripePaymentIntentId
        })
      );
    },
    async topUpCredits(input) {
      return unwrap(await send(CREDIT_TOPUP, input));
    },
    async getCreditBalance(subscriptionId) {
      return unwrap(await send(CREDIT_BALANCE, { subscriptionId }));
    },
    async listSubscriptions(params = {}) {
      return unwrap(await send(SUBSCRIPTION_LIST, params));
    }
  };
}

// src/stripe.ts
function mountStripePaymentElement(opts) {
  const elements = opts.stripe.elements({ clientSecret: opts.clientSecret });
  const element = elements.create("payment", opts.options);
  element.mount(opts.container);
  return {
    elements,
    element,
    confirm(returnUrl) {
      return opts.stripe.confirmPayment({
        elements,
        confirmParams: returnUrl ? { return_url: returnUrl } : void 0,
        redirect: "if_required"
      });
    },
    destroy() {
      try {
        element.destroy();
      } catch {
      }
    }
  };
}
async function handleStripeReturn(opts) {
  const raw = opts.query.payment_intent_client_secret;
  const clientSecret = Array.isArray(raw) ? raw[0] : raw;
  if (!clientSecret) return null;
  const { paymentIntent } = await opts.stripe.retrievePaymentIntent(clientSecret);
  if (!paymentIntent) return null;
  return {
    paymentIntentId: paymentIntent.id,
    subscriptionId: paymentIntent.metadata?.order_id,
    status: paymentIntent.status
  };
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  NexusPaymentsError,
  createNexusPaymentsClient,
  handleStripeReturn,
  mountStripePaymentElement
});
