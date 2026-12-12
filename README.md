# Voyage Creator Hub

Voyage Creator Hub is a CSE 499 senior project: a full-stack companion workspace for organizing AI-driven game and world projects.

## Core features

- User registration, sign-in, and sign-out
- Account-scoped project data
- Full project CRUD
- Full task CRUD with completion and priority
- Persistent Supabase storage
- Row Level Security for user data isolation
- AI Creator Assistant using the OpenAI Responses API
- Responsive creator dashboard

## Tech stack

- Next.js
- React
- TypeScript
- Supabase Auth + PostgreSQL
- OpenAI Responses API
- GitHub
- Vercel-compatible deployment

## Local setup

```bash
git clone https://github.com/Daltonbf/voyage-creator-hub.git
cd voyage-creator-hub
npm install
copy .env.example .env.local
npm run dev
```

Configure `.env.local` with your Supabase project URL, anon key, and OpenAI API key.

Apply `supabase/schema.sql` in the Supabase SQL editor before testing project and task functionality.

## Verification

Before the final demo, verify:

1. A new user can register, sign in, and sign out.
2. Two test users cannot access each other's projects or tasks.
3. A project can be created, read, edited, and deleted.
4. A task can be created, read, edited, completed/reopened, prioritized, and deleted.
5. Project/task data remains after logout and login.
6. The AI Creator Assistant returns suggestions from a valid concept.

See `docs/final-verification.md` for the full demo checklist.

## Security

- Real credentials belong only in `.env.local` or deployment secrets.
- RLS policies enforce per-user project and task access.
- Server routes verify authenticated users before writes.
- OpenAI credentials remain server-side.

## Author

Braden Dalton  
BYU-Idaho CSE 499 Senior Project
