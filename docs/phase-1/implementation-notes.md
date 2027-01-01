# Phase 1 — Secure Corporate Core

## Implemented in this branch
- Next.js and TypeScript application shell with responsive executive overview.
- Initial corporate division display, clearly marked as foundation/planned rather than live operational data.
- PostgreSQL schema for organizations, users, divisions, departments, memberships, scoped membership links, and append-only audit events.
- Role and permission policy helper with organization and division/department scope checks.
- Supabase Auth SSR client setup for browser and server, using publishable project credentials and cookie sessions.
- Next.js middleware token verification for the protected `/app` route.
- Server-side corporate principal resolution from verified Supabase identity plus active database membership; Auth user metadata is not trusted for roles.
- Email/password sign-in page and a protected membership checkpoint page.
- Supabase migration for Auth-user synchronization and baseline row-level security policies.
- Setup instructions and explicit environment/secret-handling guidance.
- Baseline browser security headers.

## Not yet implemented or verified
- Supabase project has not been provisioned or connected by the project owner.
- Database migrations have not been executed against a Supabase project.
- Dependency installation, typecheck, production build, automated tests, and security tests have not been run in this environment.
- No MFA enrollment or enforcement, password reset, sign-up flow, logout UI, admin membership provisioning UI, or multi-organization selection.
- No production deployment, managed secrets integration, backup/restore validation, or live database operational monitoring.
- The executive overview is a static shell, not a live dashboard.

## Security boundaries
- Supabase Auth establishes identity; corporate database membership establishes authority.
- Never accept role, organization, division, or department scopes from browser input or user-editable Auth metadata.
- New Auth signups create an internal identity record only; they receive no corporate membership automatically.
- RLS policies intentionally omit authenticated client write access for privileged corporate tables. Membership provisioning and audit writes require trusted server-side workflows.
- The current principal resolver fails closed unless exactly one active organization membership exists.
- The authorization helper is a policy primitive, not proof of identity.
- AI roles remain advisory and cannot approve reserved Chairman decisions.

## Required acceptance checks
- [ ] Owner provisions separate development, staging, and production Supabase projects.
- [ ] Apply migrations to disposable development database and review RLS behavior.
- [ ] Configure Auth URLs, session settings, and MFA policy.
- [ ] Verify sign-in, invalid/expired session handling, and protected route behavior.
- [ ] Verify no-membership users are denied and authorized memberships resolve correctly.
- [ ] Verify cross-organization, cross-division, and cross-department isolation.
- [ ] Verify direct client writes to protected tables and audit events are denied.
- [ ] Add automated unit/integration/security tests.
- [ ] Run dependency install, typecheck, build, and CI checks successfully.
- [ ] Complete backup/restore, staging review, and human release approval.
