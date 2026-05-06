# Sefcone Project Ltd

Professional business website for Sefcone Project Ltd — a CCTV and security camera sales & installation company based in Warri, Delta State, Nigeria.

## Run & Operate

- `pnpm --filter @workspace/sefcone run dev` — run the frontend (React + Vite)
- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string
- Required env: `AI_INTEGRATIONS_OPENAI_BASE_URL`, `AI_INTEGRATIONS_OPENAI_API_KEY` — OpenAI via Replit AI Integrations (auto-provisioned)

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite, Tailwind CSS, Framer Motion, wouter routing
- API: Express 5
- DB: PostgreSQL + Drizzle ORM (conversations + messages tables for AI chatbot)
- AI: OpenAI via Replit AI Integrations (gpt-5-mini for chatbot)
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle for server), Vite (frontend)

## Where things live

- `artifacts/sefcone/src/` — React frontend (pages/, components/)
- `artifacts/api-server/src/routes/` — API routes (contact.ts, chatbot.ts, health.ts)
- `lib/api-spec/openapi.yaml` — OpenAPI source of truth
- `lib/db/src/schema/` — Drizzle schema (conversations, messages)
- `lib/api-client-react/src/generated/` — generated React Query hooks
- `lib/api-zod/src/generated/` — generated Zod schemas for server validation

## Architecture decisions

- Presentation-first with backend: full-stack approach with React frontend + Express API for chatbot and contact form
- AI chatbot uses SSE streaming (not WebSockets) — raw fetch with ReadableStream on the client side
- Contact form auto-responds with a confirmation message (no email service needed for MVP)
- OpenAPI spec drives all type safety — Orval codegen generates both client hooks and server Zod schemas
- Images generated with AI (gpt-image-1) featuring Nigerian/African people and environment

## Product

- Home page: Hero, trust badges, services preview, testimonials, CTAs
- About page: Company story, team, mission, metrics
- Services page: CCTV sales, installation, complete security solutions
- Contact page: Form with auto-reply, Google Maps, WhatsApp button
- AI chatbot widget: Floating bottom-right, powered by OpenAI, trained on Sefcone info
- SEO: Unique titles, meta descriptions, OG tags on every page

## User preferences

- Strict red (#CC0000), white, black color scheme — no other brand colors
- Nigerian/African people and environment in all images
- "Your Security Is Our Priority" is the primary tagline
- Business details: No. 60 Airport Road, Opp T.M Hotel, Warri, Delta State, Nigeria; 0703 131 4689; sefconeprojectltd@gmail.com

## Gotchas

- codegen script does NOT run typecheck:libs (was removed to avoid template lib TS errors)
- `lib/api-zod/src/index.ts` only exports `./generated/api` (NOT `./generated/types`) to avoid duplicate export conflicts
- SSE endpoint (chatbot) uses raw fetch on client, not the generated hook — Orval can't type SSE responses

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
- See `.local/skills/ai-integrations-openai/SKILL.md` for OpenAI integration details
