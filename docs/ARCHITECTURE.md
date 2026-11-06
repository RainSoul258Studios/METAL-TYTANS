# System Architecture

## Overview

METAL TYTAN'S GAME is planned as a client/server application. Web/PWA and Android clients communicate with a NestJS API. The API owns identity, game state, economy rules and privileged integrations.

```text
Web PWA ─────┐
             ├── HTTPS / JSON ── NestJS API ── PostgreSQL
Android ─────┘                      │              │
                                    ├── Prisma ORM ┘
                                    ├── Google OAuth
                                    └── ZBD API (server-side only)
```

## Backend modules

- Auth: Google sign-in, sessions, account linking and authorization.
- Users: player profile and preferences.
- Game: band, musicians, skills, rehearsal, releases, venues and progression.
- Economy: in-game balances, transactions, rewards and immutable ledger.
- Wallet: payout intents and withdrawal history.
- ZBD: provider adapter, API client, event verification and reconciliation.
- Admin: support operations, risk controls and audit trail.

## Trust boundaries

Clients are untrusted. The backend must calculate rewards, validate game actions, authorize account access and communicate with ZBD. A client must never submit an authoritative balance or payout status.

ZBD credentials must remain in server-side secret storage. They must never be shipped in a PWA bundle, APK, source map or public repository.

## Payout flow (planned)

1. Player requests a payout from an authenticated client.
2. Backend validates account status, eligibility, balance, limits and risk controls.
3. Backend creates a unique payout intent and records the ledger operation transactionally.
4. Backend calls ZBD using a server-side credential and supported idempotency strategy.
5. Backend records provider identifiers and response state.
6. Provider events or polling reconcile final status.
7. Failures are handled through compensating ledger entries, not by silently rewriting history.

## Engineering requirements

- TypeScript strict mode and DTO validation.
- Database transactions for coupled state and ledger writes.
- Idempotency keys for payout creation.
- Structured logs with sensitive fields redacted.
- Unit, integration and end-to-end tests.
- Reviewed, version-controlled database migrations.
- HTTPS in all non-local environments.

## Open decisions

- Game simulation tick and balancing model.
- Session strategy for web and Android.
- ZBD product/API flow and supported payout destination.
- Reward funding, eligibility, geographic restrictions and compliance.
- Hosting, observability and backup/restore strategy.
