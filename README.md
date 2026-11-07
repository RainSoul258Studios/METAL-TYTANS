# METAL TYTAN'S GAME

**METAL-TYTANS** is a music-industry tycoon game inspired by rock-band management games. The project targets web/PWA and Android, with optional Bitcoin Lightning rewards powered by ZBD.

> Status: foundation and technical planning. Features described here are targets, not claims of an already deployed or production-ready system.

## Vision

Build and manage a metal band: recruit musicians, develop skills, rehearse, create releases, book concerts, improve equipment and venues, grow a fan base, and progress through a music career.

## Planned technology

- Frontend: React + TypeScript (PWA).
- Backend: NestJS + TypeScript.
- Data: PostgreSQL + Prisma ORM.
- Local development: Docker Compose.
- Authentication: Google OAuth 2.0 and secure application sessions.
- Bitcoin rewards: ZBD API / Bitcoin Lightning, subject to provider terms, eligibility and security review.

## Core game systems

1. Player account and profile.
2. Band creation and musician recruitment.
3. Training, rehearsals and progression.
4. Song catalogue, releases and merchandising.
5. Concert booking, venues and touring.
6. Fans, reputation, income and expenses.
7. Equipment, upgrades and management decisions.
8. Optional reward ledger and ZBD payout integration.

## Planned repository layout

```text
apps/web/                 React PWA client
apps/android/             Android client
backend/                  NestJS API and Prisma schema
packages/shared/           Shared types and validation
packages/game-engine/      Game rules and simulation
infrastructure/            Docker and deployment
docs/                      Architecture and integration plans
tests/                     Automated tests
.github/workflows/         CI workflows
```

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Database plan](docs/DATABASE.md)
- [Google authentication](docs/GOOGLE-AUTH.md)
- [ZBD integration](docs/ZBD-INTEGRATION.md)
- [Roadmap](docs/ROADMAP.md)

## Security principles

- Keep provider secrets on the backend only.
- Never embed a ZBD API key in browser or Android client code.
- Verify Google OAuth tokens on the server and validate redirect URIs.
- Maintain an auditable internal ledger for every credit/debit.
- Make payout requests idempotent and reconcile provider results.
- Apply rate limits, authorization checks, input validation and audit logging.
- Do not promise real-money rewards until funding, legal, fraud and provider requirements are validated.

## Local development

Requirements: Node.js 20.11+ and npm 10+.

```bash
npm install
cp .env.example .env
npm run dev:api
```

The API health endpoint is available at `http://localhost:3000/api/health`; integration status is at `/api/health/integrations`. Start PostgreSQL with `docker compose up -d db` when database-backed modules are introduced.

Build the static PWA bundle with:

```bash
npm run build:web
```

This copies the existing HTML game and its PWA assets into `www/`. See [Windows, PWA and Android release](docs/ANDROID-WINDOWS-RELEASE.md) for installation and Capacitor steps.

The ZBD adapter in this branch is sandbox-only and is deliberately not exposed as a public payout endpoint. Authentication, a persistent ledger, anti-cheat validation and reconciliation are required before transfers can be enabled. See [ZBD implementation status](docs/ZBD-IMPLEMENTATION-STATUS.md).

Real `.env` files, API keys, Android keystores and signing passwords must never be committed.

## License

No open-source license has been selected. All rights remain reserved unless a license is added explicitly.
