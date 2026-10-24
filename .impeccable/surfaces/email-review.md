# Email Draft Shield surface

## Mode

Operate: a reviewer edits a proposed email, reads the server-side consequence terminal, and decides whether to stop or approve a mock commit.

## Direction

Developer console inspired by Vercel and Linear. Cloud/ink surfaces, crisp blue actions, restrained status colors, Lucide icons, Tailwind CSS, and a persistent near-black consequence terminal in both themes.

## First viewport

Show the module name, current Shield Score, editable email intent, and consequence terminal together. Make dry-run status and the lack of external delivery explicit. Keep the approval affordance in the terminal until a fresh preview exists.

## Signature interaction

The pre-flight dialog compares the exact original draft with the predicted outcome. High-risk drafts are blocked. Safe and warning-level drafts require acknowledgement in the dialog before the local simulation record is created. Any draft edit invalidates the preview token in the UI; the API also verifies the token and exact-draft fingerprint.

## Motion

Short, functional transitions for loading and state changes. No ambient motion. Respect reduced-motion settings.

## Responsive and accessibility

The split view stacks on narrow screens. Use semantic labels, keyboard-operable controls, text and icon cues in addition to color, visible focus, and responsive table scrolling.

## Boundaries

No real email is sent. `POST /api/email/preview` analyzes; `POST /api/email/commit` records a mock outcome only. Code and payment modules are placeholders.
