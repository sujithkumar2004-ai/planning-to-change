# Exam Planner

Production-ready Next.js 14 App Router planner for GATE ME, CAT, DA, JAM MA, JAM PH, gym, revision, mocks/PYQs, backlog, notes, and progress tracking.

## Stack

- Next.js 14 App Router
- TypeScript
- Tailwind CSS
- Prisma
- PostgreSQL, Supabase, or Neon
- Simple signed-cookie admin login

## Planner Rules

- Date range: `2026-06-07` to `2027-02-07`
- CAT preparation ends on `2026-11-20`
- Gym tasks are included Monday to Friday
- PostgreSQL stores planner days, checkbox progress, daily score, and notes

## Environment Variables

Create `.env` locally and add the same variables in Vercel.

```bash
POSTGRES_PRISMA_URL="postgresql://USER:PASSWORD@HOST:5432/DB?sslmode=require"
AUTH_SECRET="replace-with-a-long-random-secret"
ADMIN_USERNAME="planneradmin"
ADMIN_PASSWORD="GateCat@2026!"
```

For Supabase, Neon, or Vercel Postgres, use the pooled PostgreSQL connection string for `POSTGRES_PRISMA_URL`.

## Local Setup

```bash
npm install
npm run prisma:generate
npm run prisma:migrate -- --name init
npm run dev
```

Open `http://localhost:3000`, sign in, then click `Seed` on the dashboard or call:

```bash
curl -X POST http://localhost:3000/api/seed
```

The seed route inserts all 246 planner days and creates progress rows.

## Prisma Commands

```bash
npm run prisma:generate
npm run prisma:migrate -- --name init
npm run prisma:deploy
npm run prisma:studio
```

## API Routes

- `GET /api/days` returns planner days with progress
- `PATCH /api/progress` updates one checkbox and recalculates `dailyScore`
- `PATCH /api/notes` updates daily notes
- `POST /api/seed` upserts all planner days

All planner API routes require the admin session cookie.

## Vercel Deployment

1. Push the repo to GitHub.
2. Create a PostgreSQL database on Supabase or Neon.
3. Add `POSTGRES_PRISMA_URL`, `AUTH_SECRET`, `ADMIN_USERNAME`, and `ADMIN_PASSWORD` in Vercel project settings.
4. Set the build command to `npm run build`.
5. Deploy.
6. Run migrations against production:

```bash
npm run prisma:deploy
```

7. Sign in to the deployed site and click `Seed` once.
