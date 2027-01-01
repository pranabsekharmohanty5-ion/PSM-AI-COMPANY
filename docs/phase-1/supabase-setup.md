# Supabase setup — Phase 1

## Provider architecture
Supabase Auth provides identity; Supabase PostgreSQL stores corporate data. Next.js 15 uses cookie-based SSR through `@supabase/ssr`. Corporate roles and scopes are resolved from database memberships, never editable Auth metadata. Signup creates an internal identity row only and never grants a corporate role.

## Configure a development project
1. Create a Supabase development project. Use separate projects for staging and production.
2. In Project Settings → API, copy the Project URL and publishable key.
3. Create an untracked `.env.local` at the repository root:
   ```dotenv
   NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
   ```
4. Never commit a secret/service-role key, database password, or access token. Do not paste secrets into chat or GitHub issues.
5. Configure Auth Site URL and allowed redirect URLs for localhost and the eventual deployed domain.
6. Keep public sign-up disabled unless an explicit onboarding policy is approved. Sign-up does not grant corporate access.

## Apply database migrations
Apply `0001_secure_corporate_core.sql`, then `0002_supabase_identity_rls.sql` to a disposable development project first. Review and test all policies before staging or production. Never apply to production without backup, migration review, and Chairman release approval.

The Auth trigger mirrors the Auth identity into `public.users`; it does not create memberships. Memberships and scope links require a trusted, audited provisioning process.

## Current behavior and limitations
- `/login` supports email/password sign-in.
- `/app` is protected by token verification and an active corporate membership check.
- Multiple active organization memberships fail closed until organization selection is implemented.
- Role and scope values are never accepted from browser metadata.
- No signup, password reset, MFA enrollment/enforcement, admin provisioning UI, or full logout flow is implemented.
- The app does not use a service-role key.
- This is an integration foundation, not a production security certification.

## Required release verification
Run `npm install`, `npm run typecheck`, and `npm run build`. Test sign-in, expired-session refresh, invalid sessions, users without memberships, cross-organization/division/department denial, direct client write denial, trigger privileges, RLS and grants. Configure MFA for privileged human roles, backup/restore, monitoring, and obtain human release approval before deployment.
