# Action Shield Team Pav bhaji(Cognition)
Ankit Kumar Pandey

A full-stack local prototype for rehearsing consequential agent actions before they are committed. Phase 1 is the Email Draft Shield.

## Run locally

Requirements: Node.js 20.9 or newer.

```powershell
npm install
npm run dev
```

Open [http://127.0.0.1:4174](http://127.0.0.1:4174).

## Included

- A public landing page that explains the preview-before-commit mechanism.
- Email Draft Shield workspace with a draft editor, synthetic examples, simulated attachment names, and a server-side consequence terminal.
- Risk scoring and findings for invalid or external recipients, broad recipient lists, sensitive-data and credential language, confidential content, aggressive tone, missing subjects, and missing attachments referenced in the message.
- A pre-flight dialog that compares the exact draft with predicted consequences. High-risk drafts are blocked; safe and warning-level drafts require an explicit checkbox before the mock commit.
- API routes for preview, mock commit, and activity history.
- Local JSON activity history. It stores subject, recipient summary, score, risk level, and outcome; it does not store message bodies.
- Code Sandbox and Payment Shield placeholders for future modules.
- Light and dark themes, using Lucide icons and Tailwind CSS.

## API

- `POST /api/email/preview` — analyzes a draft, returns findings, score, consequences, and a short-lived preview token bound to the exact draft.
- `POST /api/email/commit` — validates the preview token and acknowledgement, then writes an approved simulation record. It never sends email.
- `GET /api/activity` — returns the local activity log.

The preview token is held in server memory and expires after 30 minutes. Activity records are written to `data/activity.json` for this local prototype. For a deployed system, replace these local stores with a database and durable token storage, add authentication and authorization, and connect a provider only behind a separately reviewed execution adapter.

## Safety boundary

This app is a prototype. The email rules are illustrative signals, not a guarantee of safety. The project contains no email provider credentials, payment integration, or code execution environment. No external action is performed by any route.
