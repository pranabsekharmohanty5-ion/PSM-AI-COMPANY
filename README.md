# PSM AI Company

A human-governed, AI-assisted corporate operating system for coordinating multiple business divisions, specialist departments, projects, and corporate intelligence.

**Authority principle:** the Chairman and Founder remains the ultimate authority. AI professionals are advisory and preparatory only. Reserved decisions require explicit human approval.

## Phase 1 application foundation

- Next.js App Router + React + TypeScript.
- Responsive executive command-centre shell.
- Initial PostgreSQL corporate-core migration.
- Role and resource-scope authorization policy primitives.
- Fail-closed session-provider integration boundary.
- Baseline browser security headers.

## Local development

Requirements: Node.js 20.9+ and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

The current interface is a static foundation shell. Database and authentication environment values are placeholders and must be configured before protected functionality is enabled.

## Checks

```bash
npm run typecheck
npm run build
```

## Security status

Authentication is not yet connected. The session adapter deliberately fails closed when no trusted provider is configured. Never pass client-supplied roles, organization IDs, division IDs, or department IDs as proof of authorization.

The SQL migration is a development artifact and must be reviewed and tested against a disposable database before use in any persistent environment. Do not put production secrets in source control.

See:
- [Architecture overview](docs/architecture/overview.md)
- [Authority and approvals](docs/governance/authority-and-approvals.md)
- [Implementation roadmap](docs/roadmap/implementation-roadmap.md)
- [Phase 1 implementation notes](docs/phase-1/implementation-notes.md)
