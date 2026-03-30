# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Structure

```text
artifacts-monorepo/
├── artifacts/              # Deployable applications
│   └── api-server/         # Express API server
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts (single workspace package)
│   └── src/                # Individual .ts scripts, run via `pnpm --filter @workspace/scripts run <script>`
├── pnpm-workspace.yaml     # pnpm workspace (artifacts/*, lib/*, lib/integrations/*, scripts)
├── tsconfig.base.json      # Shared TS options (composite, bundler resolution, es2022)
├── tsconfig.json           # Root TS project references
└── package.json            # Root package with hoisted devDeps
```

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references. This means:

- **Always typecheck from the root** — run `pnpm run typecheck` (which runs `tsc --build --emitDeclarationOnly`). This builds the full dependency graph so that cross-package imports resolve correctly. Running `tsc` inside a single package will fail if its dependencies haven't been built yet.
- **`emitDeclarationOnly`** — we only emit `.d.ts` files during typecheck; actual JS bundling is handled by esbuild/tsx/vite...etc, not `tsc`.
- **Project references** — when package A depends on package B, A's `tsconfig.json` must list B in its `references` array. `tsc --build` uses this to determine build order and skip up-to-date packages.

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages that define it
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly` using project references

## Artifacts

### `artifacts/penulis-cerdas` (Studio Penulis Cerdas)

A full-featured academic and fiction writing assistant web app. It is a **prompt generator tool** — generates structured prompts for users to copy-paste into ChatGPT/Gemini/Claude.

**Key features:**
- Studio Akademik (Skripsi, Jurnal, Proposal, **Tesis S2/S3** presets) + Studio Fiksi
- Mode 1–6 navigation per track: Ide & Premis, Metodologi, Outline, Drafting, Editor & Reviewer, Finalisasi
- `buildPrompt()` engine — global prompt header with bilingual support (ID/EN), citation styles (APA/IEEE/Chicago/Vancouver), and structured output rules
- Wizard Ide (5-step), tool modules for each bab/section (86+ tools total)
- **New (BelajarRiset gap)**: kuesioner-builder, panduan-wawancara, koding-kualitatif, penelitian-rnd (ADDIE/4D), laporan-magang (PKL/KKN/MBKM), buku-ajar, makalah-tugas — added to Skripsi/Jurnal/Proposal/Profesional tracks
- **New (BelajarPublikasi gap)**: Preset "Tesis & Disertasi" (S2/S3) with 5-mode workflow + 3 new tools: novelty-contribution (multi-dimensional novelty scoring), systematic-literature-review (PRISMA 2020 guide), konverter-skripsi-artikel (thesis→journal IMRAD+cover letter). Konverter also added to Skripsi m7-lain and Jurnal j4-submit.
- **New (Skripsita gap)**: generator-slide-presentasi — AI generates full presentation slide blueprint from research summary (slide-by-slide content, speaker notes, timing plan, design tips, checklist hari-H). Available in Skripsi m6-final, Proposal p4-final, Tesis t5-publikasi.
- **AI to Human** (humanizer teks AI) and **Parafrase Paragraf** tools added to Editor & Reviewer section
- **Tabel Sintesis Literatur**: scite.ai-inspired tool — auto-generates "tabel penelitian terdahulu" for Bab 2 with columns (metode, sampel, temuan, relevansi, kebaruan)
- **Evaluasi Kekuatan Klaim & Hipotesis**: scite.ai fact-check inspired — rates hypothesis strength (KUAT/MODERAT/LEMAH/DIPERDEBATKAN/NOVELTY), shows supporting & contradicting evidence
- **Brain Dump → Outline Penelitian**: notis.ai-inspired — dump messy notes/voice transcripts/discussions → AI extracts structured research components (judul, gap, RQ, variabel, metode, next steps, dosen questions)
- **Devil's Advocate — Tantang Penelitianku**: notis.ai-inspired — AI critiques the full research plan from 5 harsh personas (penguji sidang, reviewer jurnal, pembimbing perfeksionis, praktisi, metodolog)
- **Comparison table on landing page**: Studio Penulis Cerdas vs ChatGPT/Gemini/Claude — 7-row feature table
- **Wawasan Ahli** expert curriculum cards per mode (insight, key points, action items, tools)
- **Stage map**: 4-stage journey labels (Inkubator Ide → Laboratorium → Studio → Arena) shown in breadcrumb
- **Expert content** per mode in `src/lib/expert-content.ts` (12 modes × full curriculum)
- **Prompt output history** — save up to 3 outputs per tool, review/copy from sidebar history panel
- **"Langkah Selanjutnya"** next-step banner after copying a prompt (suggests the next logical tool)
- **EvaluasiRubrik** upgraded: 6 evaluation aspects + rubric scale (1 Buruk / 4 Dasar / 7 Mahir / 9 Teladan / 10 Luar Biasa) with structured IMRaD output format
- Progress tracking with checklist per preset
- Project Settings modal (saved to localStorage via Zustand)
- Copy-to-clipboard prompt export with one-click links to ChatGPT, Gemini, Claude

**Chaesa Chatbot (helpdesk AI — multi-model):**
- Floating chatbot widget (bottom-right, light theme) with **8 AI model options** selectable by user
- **Model Picker** in header: Claude Sonnet/Haiku (Anthropic), Gemini 2.5 Flash/Pro (Google), Qwen 3.5 27B, DeepSeek V3, Llama 3.3 70B, Mistral Small (via OpenRouter)
- Anthropic models: full multi-agent system (Orchestrator claude-haiku-4-5 → Specialist SSE streaming)
- Gemini models: Replit AI Integrations proxy (`AI_INTEGRATIONS_GEMINI_BASE_URL/API_KEY`)
- OpenRouter models: Replit AI Integrations proxy (`AI_INTEGRATIONS_OPENROUTER_BASE_URL/API_KEY`)
- Conversations table has `model` column (default: claude-sonnet-4-6); model stored per conversation
- 4 specialist agents (Claude only): Agen Bantuan, Agen Navigasi, Agen Tugas, Agen Saran
- App knowledge encoded in `CHAESA_DIRECT_SYSTEM` for non-Claude models (simpler direct chat)
- Chat history persisted via PostgreSQL (conversations + messages tables)
- API proxy via Vite: `/api` → `localhost:8080`; esbuild bundles `@google/genai` (removed from external list)
- Icon: Microscope (research-themed) with framer-motion blink every 10s
- Components: `src/components/chatbot/ChatbotWidget.tsx`, `src/components/chatbot/types.ts` (includes AI_MODELS config)

**Routing (App.tsx):**
- `/` → `LandingPage` (marketing/conversion page, standalone with own navbar — no ChatbotWidget)
- `/studio` → `HomePage` (studio dashboard)
- `/prompt-bank` → `PromptBankPage`
- `/studio/:track/:preset/:toolId` → `Dashboard` (tool view)
- All `/studio/*` and `/prompt-bank` routes share the `ChatbotWidget` via `AppShell`

**Landing Page (`src/pages/LandingPage.tsx`):**
- Conversion-focused marketing page in Indonesian
- Sections: Hero (stats bar) → Problem → Solution/How-it-works → Features → AI Demo → Testimonials → Pricing → Final CTA → Footer
- Pricing: Paket Trial/Mahasiswa/Pro/Advance/Corporate — pembayaran via Mayar.id (set `MAYAR_API_KEY`) atau WhatsApp manual (`ADMIN_WHATSAPP`), fallback early-access signup
- Auth-aware: shows "Buka Studio" if logged in, otherwise "Masuk" + "Daftar Gratis"
- Login CTA redirects to `/api/login?returnTo=<BASE_URL>/studio` (goes to studio after auth)

**Replit Auth (web-only, OIDC/PKCE):**
- Backend: `artifacts/api-server/src/lib/auth.ts` — OIDC config, session CRUD (Redis-like via DB), `authMiddleware.ts` — attaches `req.user` from session cookie
- Routes: `GET /api/login` → Replit OIDC → `GET /api/callback` → session cookie → `GET /api/logout`
- `GET /api/auth/user` → `GetCurrentAuthUserResponse` (authenticated + user object)
- DB tables: `users` + `sessions` (pushed to DB already)
- Frontend hook: `useAuth()` from `@workspace/replit-auth-web` — fetches `/api/auth/user`, exposes `user`, `isAuthenticated`, `isLoading`, `login()`, `logout()`
- Auth is display-only (no route guards yet); studio accessible without login

**Stack:** React + Vite, Zustand (zustand + persist), framer-motion, lucide-react, Tailwind CSS

**Files:**
- `src/lib/store.ts` — global state (settings, project context, progress, savedOutputs history)
- `src/lib/navigation.ts` — mode/tool structure definitions, `getModesForTrack()`
- `src/lib/prompt-engine.ts` — `buildPrompt()` function
- `src/lib/expert-content.ts` — expert curriculum per mode + stageMap
- `src/components/layout/` — Sidebar, Header, AppLayout
- `src/components/tools/` — WizardIde, GenericGenerator, EvaluasiRubrik, ArketipKarakter, AuditNaskahAkademik, AuditNaskahFiksi, JulyciaOrkestrasi, StudioProfesional, **PakarChat**, ToolRegistry
- `src/lib/pakar-agents.ts` — Agent definitions: 52 Pakar Akademik + 6 Ahli Metodologi + 23 Departemen Profesional (id, name, icon, expertise, starterPrompts)
- `src/hooks/use-ai-stream.ts` — SSE streaming hook: creates conversation via `/api/anthropic/conversations`, streams response, tracks phases (idle/creating/streaming/done/error), exposes `agentLabel` for orchestrator → specialist labeling
- `src/components/AIResultPanel.tsx` — full markdown result panel with word count, reading time, copy button, "Unduh .docx" button (uses `docx` library for proper Word export with headings/bullets/formatting), streaming cursor animation; used in all tools
- `src/components/WawasanAhli.tsx` — collapsible expert insight panel
- `src/components/KonsultasiKilat.tsx` — collapsible amber FAQ panel per mode
- `src/components/SettingsModal.tsx`, `PromptOutput.tsx` (with history + next-step + "Jalankan dengan AI" button)
- `src/pages/Dashboard.tsx` — main page with breadcrumb, expert content, next-step wiring, mode completion toast
- `src/pages/HomePage.tsx` — dashboard homepage with 4-stage journey map + all-module progress list
- `src/lib/faq-content.ts` — Q&As for all 16 modes (4 per mode average)
- `src/lib/archetypes.ts` — 105 character archetypes in 13 categories with full trait/shadow/bestFor data

**Architecture notes:**
- `renderTool(toolId, nextStep?)` in ToolRegistry.tsx uses `React.cloneElement` to inject `nextStep` into any returned component without touching individual tool cases
- Wawasan Ahli panel auto-opens on the first tool of each mode (`defaultOpen={toolIndex === 0}`)
- KonsultasiKilat FAQ panel renders below the tool for each mode, collapsed by default
- Next-step logic in Dashboard: if current tool has a sibling, suggest it; else suggest first tool of next mode
- Mode completion toast fires in Dashboard when all tools in a mode transition from incomplete to complete

## Packages

### `artifacts/api-server` (`@workspace/api-server`)

Express 5 API server. Routes live in `src/routes/` and use `@workspace/api-zod` for request and response validation and `@workspace/db` for persistence.

- Entry: `src/index.ts` — reads `PORT`, starts Express
- App setup: `src/app.ts` — mounts CORS, JSON/urlencoded parsing, routes at `/api`
- Routes: `src/routes/index.ts` mounts sub-routers; `src/routes/health.ts` exposes `GET /health` (full path: `/api/health`)
- **Chat Pakar / Agent system** (`src/routes/anthropic/messages.ts` + `agent-prompts.ts`): When a `conversations` record has `agentId` set, the messages handler bypasses the Chaesa orchestrator and uses `getAgentSystemPrompt(agentId)` — giving each agent its own domain-specific system prompt. Works across Claude, Gemini, and OpenRouter backends.
- **Payment routes** (`src/routes/payments.ts`): `GET /api/subscription` (returns plan/status/trial info + `mayarEnabled` + `adminWhatsapp`); `POST /api/payments/create-payment` (creates Mayar.id single-payment link, stores in `payment_requests` table); `POST /api/payments/mayar-webhook` (handles `transaction.paid` / `single_payment.paid` events → activates subscription). Payment lib: `src/lib/mayar.ts`.
- **Subscription flow**: On first login, `ensureTrialSubscription()` creates a trial subscription. **Beta phase**: All trial users get free unlimited access — no expiry lock. Header shows "Akses Beta" badge. User can upgrade via Mayar.id (when `MAYAR_API_KEY` set) or WhatsApp manual payment (`ADMIN_WHATSAPP` set); fallback shows early-access email form.
- **NOTE**: Stripe was removed (not familiar in Indonesia). Use Mayar.id instead. Do NOT re-add Stripe.
- Depends on: `@workspace/db`, `@workspace/api-zod`
- `pnpm --filter @workspace/api-server run dev` — run the dev server
- `pnpm --filter @workspace/api-server run build` — production esbuild bundle (`dist/index.cjs`)
- Build bundles an allowlist of deps (express, cors, pg, drizzle-orm, zod, etc.) and externalizes the rest

### `lib/db` (`@workspace/db`)

Database layer using Drizzle ORM with PostgreSQL. Exports a Drizzle client instance and schema models.

- `src/index.ts` — creates a `Pool` + Drizzle instance, exports schema
- `src/schema/index.ts` — barrel re-export of all models
- `src/schema/<modelname>.ts` — table definitions with `drizzle-zod` insert schemas (no models definitions exist right now)
- `drizzle.config.ts` — Drizzle Kit config (requires `DATABASE_URL`, automatically provided by Replit)
- Exports: `.` (pool, db, schema), `./schema` (schema only)

Production migrations are handled by Replit when publishing. In development, we just use `pnpm --filter @workspace/db run push`, and we fallback to `pnpm --filter @workspace/db run push-force`.

### `lib/api-spec` (`@workspace/api-spec`)

Owns the OpenAPI 3.1 spec (`openapi.yaml`) and the Orval config (`orval.config.ts`). Running codegen produces output into two sibling packages:

1. `lib/api-client-react/src/generated/` — React Query hooks + fetch client
2. `lib/api-zod/src/generated/` — Zod schemas

Run codegen: `pnpm --filter @workspace/api-spec run codegen`

### `lib/api-zod` (`@workspace/api-zod`)

Generated Zod schemas from the OpenAPI spec (e.g. `HealthCheckResponse`). Used by `api-server` for response validation.

### `lib/api-client-react` (`@workspace/api-client-react`)

Generated React Query hooks and fetch client from the OpenAPI spec (e.g. `useHealthCheck`, `healthCheck`).

### `scripts` (`@workspace/scripts`)

Utility scripts package. Each script is a `.ts` file in `src/` with a corresponding npm script in `package.json`. Run scripts via `pnpm --filter @workspace/scripts run <script>`. Scripts can import any workspace package (e.g., `@workspace/db`) by adding it as a dependency in `scripts/package.json`.
