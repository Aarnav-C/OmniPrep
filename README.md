# OmniPrep

OmniPrep is a local-first, adaptive study workspace for global standardized exams. It works immediately without accounts, databases, or paid services. Optional Supabase sync and free-tier AI providers can be enabled later through `.env.local`.

## Included

- Dashboard with readiness, streak, study time, topic mastery, and an adaptive daily plan
- Exam registry for SAT, ACT, AP, IB, GRE, GMAT, LSAT, MCAT, TOEFL, IELTS, Duolingo English Test, JEE, NEET, Gaokao, PSAT, GCSE, A Levels, CAT, PTE Academic, UCAT, CLAT, and CUET
- Adaptive practice with original question bank, flags, timer, hints, worked solutions, and missed-question review cards
- Flashcards with SM-2 scheduling
- Planner generation based on weakest topics
- Analytics by exam section and topic
- Zod validation and rate limits for AI generation
- Supabase schema, RLS policies, seed data, and Edge Function stub

## Local setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. With no environment variables, data stays in browser local storage and is available offline after the first load.

## Optional services

Copy `.env.example` to `.env.local` and add Supabase publishable credentials to enable sync. Add one free-tier AI key to enable generated questions. Secret keys stay server-side. The app uses the built-in bank when a provider is unavailable or returns malformed JSON.

To regenerate the SQL seed file after changing the catalog, run `npm run seed`.

## Deployment

The project targets Vercel Hobby with `npm run build`. No cloud database is required for the local-first deployment. Add AI or Supabase environment variables in Vercel only if those services are configured.
