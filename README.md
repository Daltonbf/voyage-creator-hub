# Voyage Creator Hub

Voyage Creator Hub is a CSE 499 senior project focused on building a full-stack companion application for creators and players using AI-driven gaming platforms such as Voyage.

## Project goals

The application is planned to include:

- User authentication
- Persistent database storage
- Creator project CRUD
- Project task CRUD
- AI-assisted idea generation
- A user dashboard

Additional features such as saved experiences, favorites, advanced filtering, activity history, and analytics are currently considered stretch goals.

## Tech stack

Initial scaffold:

- Next.js
- React
- TypeScript
- ESLint

Database, authentication, and AI providers will be selected as the architecture is finalized.

## Getting started

Clone the repository:

```bash
git clone https://github.com/Daltonbf/voyage-creator-hub.git
cd voyage-creator-hub
```

Install dependencies:

```bash
npm install
```

Create a local environment file:

```bash
copy .env.example .env.local
```

Start the development server:

```bash
npm run dev
```

Then open:

```
http://localhost:3000
```

## Useful commands

```bash
npm run dev
npm run build
npm run lint
npm run typecheck
```

## Requirements

The current initial functional requirements are stored in:

`docs/initial-requirements.md`

The final must-have and stretch requirements will be refined in the Week 07 Software Requirements Specification.

## Environment variables

Never commit real API keys or credentials.

Use `.env.local` for local secrets and use `.env.example` only as a template.

## Author

Braden Dalton  
BYU-Idaho CSE 499 Senior Project
