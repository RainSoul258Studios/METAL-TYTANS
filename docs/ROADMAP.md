# Development Roadmap

A task is Done only after implementation and verification.

## Phase 0 — Repository foundation
- [x] Verify repository and default branch.
- [x] Add project overview and technical documentation.
- [x] Add secret-safe .gitignore.
- [ ] Set repository visibility to Public as agreed.
- [ ] Create GitHub Project board and connect repository.
- [ ] Add issue templates, pull request template and CI checks.

## Phase 1 — Application scaffold
- [ ] Select package manager and Node.js version.
- [ ] Scaffold React + TypeScript PWA.
- [ ] Scaffold NestJS API.
- [ ] Add PostgreSQL and Docker Compose.
- [ ] Configure Prisma and first reviewed migration.
- [ ] Add linting, formatting and automated tests.

## Phase 2 — Identity
- [ ] Configure Google Cloud OAuth client and exact callback URLs.
- [ ] Implement Google OAuth callback and server-side validation.
- [ ] Create application user and linked identity records.
- [ ] Implement secure sessions, logout and account linking.
- [ ] Verify complete local login flow.

## Phase 3 — Game core
- [ ] Define player profile and band creation.
- [ ] Implement musician recruitment and skills.
- [ ] Implement rehearsal and progression rules.
- [ ] Implement songs, releases and catalogue.
- [ ] Implement concerts, venues, fans and reputation.
- [ ] Add balancing tests and deterministic game rules.

## Phase 4 — Economy and ZBD
- [ ] Finalize reward model and withdrawable balance rules.
- [ ] Implement append-only ledger and reconciliation.
- [ ] Verify ZBD API requirements and account eligibility.
- [ ] Implement backend-only ZBD adapter.
- [ ] Implement payout idempotency, limits and audit logs.
- [ ] Test failure, timeout, retry and duplicate scenarios.
- [ ] Enable real payouts only after security and compliance review.

## Phase 5 — Clients and release
- [ ] Complete installable PWA.
- [ ] Decide Android packaging strategy and implement client.
- [ ] Add end-to-end tests.
- [ ] Configure CI/CD and deployment environments.
- [ ] Configure backups, monitoring and incident procedures.
- [ ] Prepare release checklist and user documentation.

## Definition of Done

A feature is complete only when acceptance criteria, automated tests, relevant security review, documentation and verification evidence are recorded.
