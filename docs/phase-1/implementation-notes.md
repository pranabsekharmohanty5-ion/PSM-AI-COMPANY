# Phase 1 — Secure Corporate Core

## Implemented in this branch
- Next.js and TypeScript application shell with responsive executive overview.
- Initial corporate division display, clearly marked as foundation/planned rather than live operational data.
- PostgreSQL migration for organizations, users, divisions, departments, memberships, scoped membership links, and append-only audit events.
- Role and permission policy helper with organization and division/department scope checks.
- Fail-closed authentication-provider adapter boundary.
- Baseline browser security headers.

## Not yet implemented
- No real identity provider is connected. The session adapter intentionally fails closed until a verified provider is configured.
- No database connection, migration runner, repository layer, or live data API is configured.
- No MFA enrollment or enforcement is active.
- No production deployment, secrets manager, automated security test suite, or backup/restore validation is configured.
- The executive overview is a static shell, not a live dashboard.

## Required decisions before completing Phase 1
1. Select the identity provider and configure its production application, callback URLs, session settings, and MFA policy.
2. Select the PostgreSQL hosting provider and provision separate development, staging, and production databases.
3. Configure managed secrets and deployment environments.
4. Implement and test server-side session validation, database access, organization membership resolution, and audit writes.
5. Add automated unit, integration, authorization, and cross-organization isolation tests.
6. Review the schema and threat model before applying migrations to any persistent environment.

## Security boundary
The authorization helper is a policy primitive only. It is not proof of identity and must never be called with client-supplied role or scope data. Production APIs must derive the principal from a cryptographically verified server-side session and load current membership and resource scope from trusted storage on each request or from a securely invalidated cache.

## Acceptance checklist
- [ ] Identity provider configured and verified.
- [ ] MFA policy configured and tested.
- [ ] PostgreSQL provisioned with least-privilege credentials.
- [ ] Migrations tested against disposable development data.
- [ ] Server-side authorization tests cover role and resource boundaries.
- [ ] Cross-organization and cross-division denial tests pass.
- [ ] Audit events are append-only for the application database role.
- [ ] Secrets are absent from source control.
- [ ] Build and type checks pass in CI.
- [ ] Staging review and human release approval completed.
