# Beat The Inflation (BTI) — Financial Education & Lead Platform

A production-minded financial education and lead-generation platform built from the legacy
"WFG-Financial-Website" SRS, fully rebranded to **Beat The Inflation / BTI** (see
*Migration notes* below). Public marketing site, interactive calculators, a database-backed
resource library with a compliance approval workflow, and a role-protected admin portal.

## Stack

- **Next.js 16** (App Router, Turbopack, standalone output) + **TypeScript**
- **Tailwind CSS v4** (CSS-first tokens, class-based dark mode via `next-themes`)
- **Prisma 7** + **PostgreSQL** (driver adapter `@prisma/adapter-pg`)
- **Auth.js (NextAuth v5)** credentials auth, JWT sessions, role-based access
- **React Hook Form + Zod** for all forms; **Recharts** for calculator visuals
- ESLint + Prettier, Docker + docker-compose

Deviations from the SRS-preferred stack, briefly: shadcn/ui was replaced with a small
hand-rolled component system in the same spirit (variant-based, Tailwind, accessible
primitives) to keep the bundle lean and the look custom; Framer Motion was omitted —
the restrained motion required is achieved with CSS transitions and honors
`prefers-reduced-motion`.

## Quick start

```bash
# 1. Install
npm install

# 2. Environment
cp .env.example .env        # then set AUTH_SECRET (npx auth secret)

# 3. Database
docker compose up -d db     # local PostgreSQL 16 on :5432
npx prisma migrate deploy   # apply committed migrations (or: npm run db:migrate)
npm run db:seed             # demo content + users

# 4. Run
npm run dev                 # http://localhost:3000
```

**No database handy?** The public site still runs: every marketing page falls back to the
same content the seed script writes (see `src/lib/content.ts` → `tryDb`). The admin portal
requires the database and will tell you so.

### Demo logins (after seeding)

| Role                | Email                  | Capabilities                             |
| ------------------- | ---------------------- | ---------------------------------------- |
| Admin               | admin@bti.example      | Everything, incl. settings & calculators |
| Editor              | editor@bti.example     | Create/edit content, manage leads        |
| Compliance Reviewer | compliance@bti.example | Approve/reject content with comments     |

Password for all three: the `SEED_USER_PASSWORD` value in your `.env`
(default `ChangeMe-BTI-2026!`).

## Using the platform

### The public site (no login required)

Everything below is open to any visitor at `http://localhost:3000`. All pages
support light/dark mode (toggle in the header), are keyboard-navigable (a
skip-to-content link appears on first Tab), and respect `prefers-reduced-motion`.

| Page | What visitors can do |
| --- | --- |
| **Home** `/` | Value proposition, featured resources, partner strip, testimonials (with compliance disclosure), and calls-to-action into tools and contact. |
| **About** `/about` | Mission, approach, and how the education-first model works. |
| **IUL** `/iul` | Plain-language explainer of Indexed Universal Life: how crediting works, costs, pros/cons comparison table, FAQ (with JSON-LD for search engines). |
| **Annuities** `/annuities` | Annuity types (MYGA, fixed indexed, immediate), suitability considerations, FAQ. |
| **Wealth Transfer** `/wealth-transfer` | Generational wealth and legacy-planning education. |
| **Partners** `/partners` | Carrier/partner directory (placeholder names until written permissions are on file). |
| **Tools** `/tools` | Four interactive calculators — see below. |
| **Resources** `/resources` | The article library: full-text search (`?q=`), category filter, featured items. Articles only appear here after compliance approval. |
| **Article** `/resources/[slug]` | Full article with reading time, tags, share buttons, related articles, optional embedded video, and optional PDF download. |
| **Contact** `/contact` | Lead form and appointment scheduling — see below. |
| **Privacy / Legal** `/privacy`, `/legal` | Privacy policy and the full set of DB-managed compliance disclosures. |

**The four calculators** (`/tools`) — every output is labeled hypothetical, and
the growth/income assumptions behind them are admin-tunable without a deploy:

1. **IUL Growth Estimator** — projects cash value across conservative, moderate,
   and favorable crediting scenarios, net of simplified policy costs (chart + table).
2. **Retirement Income Calculator** — balance at retirement, sustainable monthly
   income, and how long a target income would last.
3. **Life Insurance Needs Calculator** — DIME method (Debt, Income, Mortgage,
   Education) coverage estimate.
4. **"Is IUL Right for Me?" quiz** — short suitability quiz with an honest
   "maybe not" answer path.

**Forms a visitor can submit** (all validated client- and server-side with zod,
spam-protected by a honeypot field, and consent-gated):

- **Lead form** (`/contact`) — name, state, areas of interest, message, and a
  required consent checkbox. Lands in **Admin → Leads** as status `NEW`.
- **Appointment request** (`/contact#schedule`) — topic, preferred date/time,
  and required consent (persisted). Lands in **Admin → Appointments** as
  `REQUESTED`. If `NEXT_PUBLIC_SCHEDULER_EMBED_URL` is set, an embedded
  scheduler (e.g. Calendly) renders instead of the native form.

### The admin portal (`/admin`)

Log in at `/admin/login`. Every route under `/admin` is protected twice (proxy +
layout) and every mutation re-checks the role server-side.

**Role permission matrix:**

| Capability | Admin | Editor | Compliance Reviewer |
| --- | :-: | :-: | :-: |
| View dashboard, leads, appointments, content, queue | ✅ | ✅ | ✅ |
| Create / edit articles, submit for review | ✅ | ✅ | — |
| Approve / reject articles (publishes on approval) | ✅ | — | ✅ |
| Archive articles | ✅ | — | — |
| Update lead & appointment statuses | ✅ | ✅ | — |
| Edit calculator assumptions | ✅ | — | — |
| Edit site settings | ✅ | — | — |

Screens that a role can see but not act on render in view-only mode with an
explanatory banner — UI hiding is never the only gate.

**Screen-by-screen:**

- **Dashboard** (`/admin`) — at-a-glance stats (total/uncontacted leads, pending
  reviews, published resources, open appointment requests), the five latest
  leads, and the most recent audit-log activity. Warns clearly if the database
  is unreachable.
- **Leads** (`/admin/leads`) — every public lead submission with contact info,
  state, interest tags, and message. Admin/Editor can advance the status:
  `NEW → CONTACTED → QUALIFIED → CONVERTED / CLOSED`.
- **Appointments** (`/admin/appointments`) — appointment requests with topic and
  preferred time. Status flow: `REQUESTED → CONFIRMED → COMPLETED / CANCELLED`.
- **Resources** (`/admin/resources`) — all articles with status badges. From
  here Admin/Editor can create (**New article**), edit, **submit for review**,
  or (Admin only) archive. The editor form covers title, slug, excerpt,
  markdown content, category, type (article/guide/video), tags, video embed
  URL (https-only), download URL, and featured flag.
- **Compliance** (`/admin/compliance`) — the review queue. Each pending article
  shows its full content inline; Admin/Compliance Reviewer approve (sets
  `publishedAt` → article goes live) or reject, with an optional comment.
  Recent decisions are listed below the queue. Every decision is audit-logged.
- **Calculators** (`/admin/calculators`) — edit the numeric assumptions behind
  the public calculators (rates as decimals, e.g. `0.055` = 5.5%). Changes
  apply to `/tools` immediately; only existing assumption keys are accepted.
- **Settings** (`/admin/settings`, Admin only) — DB-managed site text that
  feeds the public site without a deploy: site tagline, contact email/phone
  (footer + contact page), the license disclosure line (global footer), and
  the testimonial disclosure note.

### The content lifecycle (end-to-end walkthrough)

1. **Editor** logs in → Resources → New article → writes content → **Save
   draft** (status `DRAFT`, not public).
2. Editor clicks **Submit for review** (status `PENDING_REVIEW`; a `PENDING`
   compliance review record is created).
3. **Compliance Reviewer** (or Admin) opens the Compliance queue, reads the
   full content inline, and **approves** (status `APPROVED`, `publishedAt`
   stamped — the article is now live on `/resources` and in the sitemap) or
   **rejects** with a comment (status `REJECTED`; the editor can revise and
   resubmit).
4. **Admin** can **archive** any article to pull it from the public site.
5. Every step is recorded in the audit log with actor, action, and timestamp.

Editors can never publish their own work — approval is structurally restricted
to the reviewer roles, which is the heart of the compliance design.

## Scripts

| Script               | Purpose                              |
| -------------------- | ------------------------------------ |
| `npm run dev`        | Dev server (Turbopack)               |
| `npm run build`      | Production build                     |
| `npm run start`      | Serve production build               |
| `npm run lint`       | ESLint                               |
| `npm run format`     | Prettier                             |
| `npm run db:migrate` | Create/apply migrations (dev)        |
| `npm run db:deploy`  | Apply committed migrations (prod/CI) |
| `npm run db:seed`    | Seed demo content                    |
| `npm run db:studio`  | Prisma Studio                        |

## Architecture

```
src/
  app/
    (marketing)/        # public site: home, about, iul, annuities, wealth-transfer,
                        # partners, tools, resources(+[slug]), contact, privacy, legal
    admin/
      login/            # public login page
      (dashboard)/      # protected: dashboard, leads, appointments, resources(+editor),
                        # compliance queue, calculators, settings
    api/auth/[...nextauth]/
    sitemap.ts, robots.ts, error.tsx, not-found.tsx
  components/
    ui/                 # button, card, badge, inputs, tabs, accordion, table, toast,
                        # alert, skeleton, empty-state, stat
    layout/             # header (mobile drawer), footer (disclosure strip), theme toggle
    sections/           # page hero, section heading, CTA band, FAQ (+JSON-LD),
                        # comparison table, testimonials, disclaimer system, share buttons
    calculators/        # 4 tools + shared shell & slider field
    forms/              # lead form, appointment form, scheduler adapter
    admin/              # shell, status badges/selects, article form, review actions
  lib/
    site.ts             # brand, nav, contact config
    calculators.ts      # pure, configurable calculation engines
    validators.ts       # zod schemas (client + server reuse)
    content.ts          # DB access with seed-equivalent fallback
    fallback-content.ts # canonical demo content (shared with seed)
    actions/            # server actions (public capture / admin workflows / auth)
    auth.ts, auth.config.ts, prisma.ts, markdown.tsx
  proxy.ts              # route protection for /admin/* (Next 16 middleware convention)
prisma/
  schema.prisma, migrations/0001_init, seed.ts
```

### Compliance framework

- `Disclosure` records (DB-managed) render in the footer trust strip and on `/legal`.
- `DisclaimerNote` component provides reusable educational / calculator / contact /
  product disclaimers; every calculator and education page carries one.
- Content workflow: `DRAFT → PENDING_REVIEW → APPROVED | REJECTED (→ ARCHIVED)`.
  Editors cannot publish; approval (which sets `publishedAt`) is restricted to
  Admin / Compliance Reviewer and is recorded in `ComplianceReview` + `AuditLog`.
- Calculator outputs are labeled hypothetical everywhere; no guarantee language anywhere.
- Testimonials carry a compensation/outcome disclosure; partner names are placeholders
  pending written carrier permissions (insurance advertising rules).

### Auth & roles

`/admin/*` is guarded twice: by `src/proxy.ts` (edge) and by the dashboard layout
(server). Server actions re-check roles via `requireRole()` — UI hiding is never the
only gate. Roles: `ADMIN` (full), `EDITOR` (content + leads, no publish),
`COMPLIANCE_REVIEWER` (review queue decisions).

### Calculators

Engines live in `src/lib/calculators.ts` as pure functions; their assumptions are stored
in the `CalculatorConfig` table and editable at **Admin → Calculators** (decimals,
e.g. `0.055` = 5.5%). Safe defaults apply when the DB is unavailable.

### Scheduler integration

`SchedulerSection` embeds any provider via `NEXT_PUBLIC_SCHEDULER_EMBED_URL`
(e.g. a Calendly event URL). When unset, a fully functional native appointment-request
flow (backed by `AppointmentRequest`) renders instead — a working local mock, not a dead
placeholder. Email/SMS notification env vars are scaffolded in `.env.example`.

## Deployment

```bash
# Full containerized run (app + db)
docker compose --profile full up --build
```

The `Dockerfile` builds the standalone Next.js output (small runtime image, non-root
user). For platforms like Vercel/Fly/Render: set `DATABASE_URL`, `AUTH_SECRET`,
`NEXT_PUBLIC_SITE_URL`; run `prisma migrate deploy` and `prisma db seed` as release
steps.

### Before real launch (placeholders to replace)

- State license numbers (`siteConfig.licenseLine` + `compliance.license_line` setting)
- Real carrier names/logos — only with written permission on file
- Contact details / address in `src/lib/site.ts`
- Legal & privacy text review by counsel
- Guide PDFs in `public/guides/` (current files are stamped placeholders)
- reCAPTCHA keys (forms ship with a honeypot; wire `RECAPTCHA_*` for stronger protection)
- Verified figures for the home-page stats band

## Migration notes (developer-only)

This codebase was generated from a legacy SRS titled "WFG-Financial-Website-SRS" for a
World Financial Group agent site. Per the rebrand directive, **all** public-facing
branding, copy, metadata, and disclosures use *Beat The Inflation* / *BTI*; "WFG" appears
only in this note and a comment in `src/lib/site.ts`. Carrier affiliations implied by the
legacy document (e.g. Transamerica) were deliberately **not** carried over — affiliation
claims require verification, so demo partners are clearly fictional placeholders.
