# Final Verification Checklist

This checklist maps directly to the six must-have requirements.

## MH-1 User Authentication

- Create a test account.
- Sign in successfully.
- Confirm dashboard access.
- Sign out.
- Confirm dashboard redirects unauthenticated users to sign-in.

## MH-2 User Data Isolation

- Create Account A and Account B.
- Create a project and task under Account A.
- Sign in as Account B.
- Confirm Account A data is not displayed or editable.

## MH-3 Project CRUD

- Create a project.
- Confirm it appears in the dashboard.
- Edit title, description, and status.
- Refresh and confirm the changes persist.
- Delete the project and confirm it disappears.

## MH-4 Task CRUD

- Select a project.
- Create a task.
- Edit its title, description, and priority.
- Mark it complete, then reopen it.
- Delete it and confirm it disappears.

## MH-5 Persistent Database Storage

- Create project/task data.
- Refresh the browser.
- Sign out and sign back in.
- Confirm the data remains available.

## MH-6 AI Creator Assistant

- Enter a concept longer than 10 characters.
- Submit it to the assistant.
- Confirm the app returns suggestions for creative development.
- Remove the OpenAI key temporarily and confirm the app returns a safe configuration error rather than exposing credentials.

## Final quality checks

- Run `npm run typecheck`.
- Run `npm run lint`.
- Run `npm run build`.
- Test desktop and narrow/mobile layouts.
- Confirm no real secrets are committed.
