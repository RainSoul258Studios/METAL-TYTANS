# Database Plan

PostgreSQL is the planned relational database. Prisma will manage schema definitions, migrations and typed data access. This is a domain proposal, not a migrated schema.

## Proposed entities

| Domain | Initial entities | Purpose |
|---|---|---|
| Identity | User, AuthAccount, Session | Player identity and linked providers |
| Game | PlayerProfile, Band, Musician, Venue | Core management simulation |
| Progression | Skill, Training, Rehearsal, Milestone | Development and unlocks |
| Music | Song, Release, ReleaseTrack, Merchandise | Catalogue and publishing loop |
| Live | Concert, Tour, ConcertResult | Booking and performance |
| Economy | GameWallet, LedgerEntry, RewardEvent | Internal accounting |
| Payout | PayoutRequest, ProviderTransfer | External reward withdrawals |
| Operations | AuditLog, IdempotencyRecord | Security and duplicate prevention |

## Accounting invariants

- Store monetary values as integer units; never use floating-point arithmetic.
- Record ledger entries as append-only events.
- Represent credits and debits explicitly and validate transaction consistency.
- Correct posted entries with compensating entries, never silent edits.
- Use database transactions for balance projections and ledger writes.
- Enforce unique idempotency keys for payout intents.
- Distinguish virtual game points from satoshis and other external units.

## Data handling

- Use UTC timestamps.
- Avoid storing OAuth tokens unless required; encrypt retained tokens.
- Never store API secrets in seed files or committed fixtures.
- Define retention and deletion rules before production launch.
