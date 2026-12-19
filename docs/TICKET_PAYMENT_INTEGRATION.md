# Ticket payments — integration requirements

Status: not live. No provider credentials or merchant accounts have been verified. Do not enable sales until end-to-end sandbox tests and merchant approval are complete.

## Provider routing
- Kenya: M-Pesa Express (Daraja) for eligible Kenyan numbers; KES.
- International cards: Stripe Checkout where the merchant is eligible and activated.
- PayPal Checkout: additional international option, subject to merchant eligibility and supported currency.
- Display only methods actually enabled for the merchant and currency. Do not silently convert currencies; show the final charge currency and amount before approval.

## Required checkout lifecycle
1. Select a ticket category and quantity; validate availability and price on the server. Confirm ticket prices, taxes, refund terms and capacity before launch.
2. Create a pending order with a unique reference and an idempotency key. Reserve inventory with expiry.
3. Initiate provider checkout from a server-side function. Never collect card details or M-Pesa PINs on the site.
4. Confirm payment through provider-verified events or server-side provider queries. Never treat a browser redirect or an unverified callback as payment.
5. Reconcile amount, currency, merchant and order reference. Atomically mark paid and issue unique tickets once; handle duplicate notifications, pending, failed, cancelled, refunded and expired payments.
6. Deliver confirmation and tickets only after verified payment. Provide an order status page and an admin reconciliation process.

## Configuration
Use server-side secret storage, not source control or browser environment variables. Set up separate sandbox and live credentials for each provider. Configure provider callback/webhook URLs for the deployed environment. M-Pesa needs an approved shortcode, Daraja application and passkey; Stripe needs an activated eligible account; PayPal needs a merchant app and supported currency. Confirm merchant settlement accounts and applicable provider terms.

## Acceptance tests
Test successful, declined, cancelled, delayed and duplicate payments; mismatched amounts; expired reservations; concurrent purchases; ticket issuance and delivery; refunds; and reconciliation for each provider. Test in sandbox first. Obtain explicit approval before enabling live charges or deploying production functions.
