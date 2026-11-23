# ZBD Integration — Implementation Status

## Implemented in this branch

- Backend-only ZBD service module.
- Explicit sandbox mode configuration.
- Sandbox endpoint adapter for sending to a ZBD gamertag.
- Server-side API key handling; credentials are never returned by the health endpoint.
- Public integration status endpoint at `GET /api/health/integrations`.
- Hard sandbox amount ceiling of 10,000 sats per adapter call.
- Timeout handling and basic input validation.

## Intentionally not enabled

The sandbox adapter is not exposed through a public payout controller. A client must not be able to trigger a Bitcoin transfer before the following controls exist:

1. Authenticated account/session and authorization.
2. Persistent PostgreSQL user and game state.
3. Append-only ledger with transactionally reserved withdrawable balance.
4. Server-authoritative reward calculation and anti-cheat controls.
5. Idempotent payout intent creation and provider reconciliation.
6. Rate limits, risk controls, audit events and operational alerts.
7. Verified provider requirements, account eligibility, funding and legal review.

## Provider constraints to verify

The current ZBD sandbox documentation describes the sandbox base URL as `https://sandbox.api.zbdpay.com`, uses the `apikey` request header, and documents `POST /v0/gamertag/send`. The sandbox page states that this is currently the only available sandbox endpoint and that production access requires identity/business verification. Do not assume Lightning Address or other payout destinations work in sandbox until the current API reference confirms it.

Reference: https://docs.zbdpay.com/get-started/sandbox-project

## Configuration

Set `ZBD_MODE=sandbox` and `ZBD_API_KEY` in an untracked local `.env`. Keep `ZBD_REAL_PAYOUTS_ENABLED=false`. Never put the key in frontend variables, Capacitor assets, Android resources, source maps or GitHub commits.


## Standalone client safety state

The current HTML standalone client runs a browser-local game profile and stores its progress in local storage. Its displayed sats are virtual game credits only; they have no monetary value and are not withdrawable.

- Google sign-in is not simulated by decoding a token in the browser.
- ZBD sign-in is unavailable in standalone mode.
- Withdrawal controls remain disabled in the client.
- The NestJS backend currently exposes health and integration-status endpoints only. It does not yet provide the authentication, persistent game/economy ledger or wallet endpoints expected by a connected client.
- Do not describe the current build as earning or paying real Bitcoin. Any future payout implementation must be server-authoritative and pass the controls listed above.
