# Database Design

## Purpose

The initial data model supports the Week 07 must-have requirements for:

- authenticated user data
- project CRUD
- task CRUD
- persistent storage
- user data isolation

## Relationships

```text
auth.users
   |
   +----< projects
             |
             +----< project_tasks
```

Each project belongs to one authenticated user. Each task belongs to one project and also records the owning user for straightforward authorization.

## Security

Supabase Row Level Security (RLS) is enabled on both application tables.

Policies restrict reads and writes to rows where `auth.uid()` matches the stored `user_id`. Task creation additionally verifies that the selected project belongs to the signed-in user.

## Next implementation step

Create a Supabase project, apply `supabase/schema.sql`, add the URL and anon key to `.env.local`, then connect authentication and the first project CRUD screen.
