# ProjectFlow — Project Management CRM

A self-hosted project management CRM for tracking clients, projects, tasks,
budgets, and email correspondence — with an AI-generated daily briefing and
email summarizer powered by Claude.

## Stack

- **Next.js 16** (App Router) + **Tailwind CSS v4**
- **SQLite** via **Prisma ORM** (local file database, zero external setup)
- **NextAuth v5** (Credentials provider — email/password, no OAuth)
- **Anthropic API** (`claude-sonnet-4-6`) for the Daily Briefing and Email Summarizer
- **shadcn/ui** components (built on Base UI primitives) with dark mode via `next-themes`

> Note: this project runs on Next.js 16, which renamed `middleware.ts` to
> `proxy.ts` and made all route `params`/`searchParams` async. If you're
> used to older Next.js versions, keep that in mind when extending the app.

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

```bash
cp .env.example .env
```

Fill in `.env`:

- `DATABASE_URL` — leave as `file:./dev.db` for local SQLite.
- `NEXTAUTH_SECRET` — generate one with `openssl rand -base64 32`.
- `NEXTAUTH_URL` — `http://localhost:3000` for local dev.
- `ANTHROPIC_API_KEY` — your Anthropic API key (required for the Daily
  Briefing and Email Summarizer features; the rest of the app works without it).

### 3. Set up the database

```bash
npx prisma migrate dev
```

This creates `dev.db`, applies the schema, and runs `prisma/seed.ts`, which
seeds:

- 2 clients (Acme Furnishings, Stark Retail Group)
- 3 projects (Website Redesign, Showroom Catalog Launch, POS System Rollout)
- 6 tasks across those projects with varying status/priority/due dates
- 7 budget entries (income + expense)
- 3 email logs
- 1 login user: **admin@example.com / password123**

If you ever want to reset the database from scratch:

```bash
npx prisma migrate reset
```

### 4. Run the app

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) and sign in with
`admin@example.com` / `password123`.

## Project structure

```
prisma/
  schema.prisma        # Client, Project, Task, BudgetEntry, EmailLog, MonitoredEmailAccount, User
  seed.ts               # Seed data
src/
  app/
    login/               # Public login page + server action
    (app)/               # Authenticated app shell
      page.tsx            # Dashboard
      clients/            # Clients list + detail
      projects/            # Projects (kanban by status) + detail (tabs)
      tasks/               # Global filterable task list
      budget/              # Global income/expense table
      settings/            # Monitored email accounts
    api/                 # REST-ish route handlers (clients, projects, tasks,
                          # budget, emails, briefing, settings/email-accounts)
  components/            # Shared UI + shadcn primitives in components/ui
  lib/
    prisma.ts            # Prisma client singleton
    auth.ts               # NextAuth config (Credentials provider)
    anthropic.ts          # generateDailyBriefing() + summarizeEmail()
  proxy.ts               # Auth gate for all routes (Next.js 16's middleware replacement)
```

## AI features

- **Daily Briefing** (Dashboard → "Generate Today's Briefing"): sends all
  open tasks due within the next 7 days, plus the 10 most recent email logs,
  to Claude and renders a structured Markdown report (Priorities, Risks,
  Suggested Actions).
- **Email Summarizer** (any "Log Email" dialog → "Summarize with Claude"):
  paste a subject + body, and Claude returns a short summary plus a
  best-guess client/project match, which pre-fills the assignment fields.

Both features require `ANTHROPIC_API_KEY` to be set — without it, those two
buttons will show an error toast but the rest of the app is unaffected.

## Email integration

Email logs are currently added **manually** — paste a subject and body, and
optionally run it through the summarizer. There's a `MonitoredEmailAccount`
model and a Settings page for registering inboxes you intend to track, but no
inbox is actually polled yet.

This is intentional groundwork for a **future Gmail MCP integration**: see
the comment block in [`src/lib/anthropic.ts`](src/lib/anthropic.ts) and the
comment in [`src/app/api/emails/route.ts`](src/app/api/emails/route.ts) for
where that sync job should hook in — it would poll each
`MonitoredEmailAccount`, fetch new messages via Gmail MCP tools, run them
through `summarizeEmail()`, and create `EmailLog` rows automatically instead
of requiring manual entry.

## Notes

- This Next.js version pins `prisma`/`@prisma/client` to v6 — Prisma 7
  changed schema/config conventions significantly (datasource `url` moved
  out of `schema.prisma`), so v6 was used to keep the setup conventional.
- Dark mode toggle lives in the sidebar (desktop) / mobile menu sheet.
- The mobile layout collapses the sidebar into a slide-over sheet under the `md` breakpoint.
