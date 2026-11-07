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
- [x] Select npm workspaces and Node.js 20 baseline.
- [ ] Scaffold React + TypeScript PWA (current client remains the existing standalone HTML game).
- [x] Add initial NestJS API workspace and health endpoint.
- [x] Add PostgreSQL Docker Compose service.
- [ ] Configure Prisma and first reviewed migration.
- [x] Add initial GitHub Actions build and PWA metadata validation.
- [ ] Add comprehensive unit, integration and end-to-end tests.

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
- [ ] Verify all ZBD API requirements and account eligibility.
- [x] Add a server-only ZBD sandbox adapter (not publicly callable).
- [ ] Implement persistent payout ledger, idempotency, limits and audit logs.
- [ ] Test failure, timeout, retry and duplicate scenarios.
- [ ] Enable real payouts only after security and compliance review.

## Phase 5 — Clients and release
- [x] Add PWA manifest, service worker, offline fallback and HTML registration.
- [x] Select Capacitor as the Android packaging strategy and add configuration.
- [ ] Generate and test the native Android project on a workstation with Android SDK.
- [ ] Add end-to-end tests.
- [ ] Configure CI/CD and deployment environments.
- [ ] Configure backups, monitoring and incident procedures.
- [ ] Prepare release checklist and user documentation.

## Definition of Done

A feature is complete only when acceptance criteria, automated tests, relevant security review, documentation and verification evidence are recorded.
