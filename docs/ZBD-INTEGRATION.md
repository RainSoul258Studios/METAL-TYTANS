# ZBD / Bitcoin Lightning Integration

## Scope

ZBD is planned as the external provider for optional Bitcoin Lightning reward payouts. All ZBD API calls must originate from the backend. The browser and Android app must never receive the ZBD API key.

Official API key documentation: https://docs.zbdpay.com/bitcoin/start/api-keys

## Proposed adapter

- ZbdClient: authenticated HTTP client and timeout handling.
- ZbdService: provider operations exposed to application modules.
- PayoutService: eligibility, balance checks, limits and idempotency.
- LedgerService: internal accounting and immutable transaction history.
- ReconciliationService: compare local payout state with provider state.
- WebhookController: accept provider events only after authenticity checks supported by ZBD.

Confirm the supported ZBD product, endpoints, authentication scheme, limits, payout destination requirements and webhook verification against current official documentation before implementation.

## Secret management

Example backend-only variables:

```dotenv
ZBD_API_KEY=replace-with-secret
ZBD_API_BASE_URL=replace-with-documented-base-url
```

Do not commit real values. Do not place the key in React environment variables, public runtime configuration, Android resources, logs or client requests.

## Safe payout lifecycle

1. Authenticated player requests a payout.
2. Backend validates status, eligibility, available balance and limits.
3. Backend creates a unique payout intent and reserves/debits funds transactionally.
4. Backend sends the provider request using an idempotency strategy supported by the API.
5. Backend records provider identifiers and response state.
6. Events or polling reconcile the final status.
7. Failed/reversed payouts are handled with compensating ledger entries.

## Safeguards

- Separate game points from withdrawable satoshis.
- Never trust reward amounts calculated by the client.
- Rate-limit payout endpoints and detect suspicious activity.
- Maintain an audit trail for reward creation and withdrawal.
- Handle retries, timeouts and duplicate requests safely.
- Apply provider terms, eligibility, fraud prevention and applicable legal requirements.
- Do not enable real payouts until funding and operational controls are approved.

## Status

Planning only. No live ZBD credentials or production payout flow are configured in this repository.
