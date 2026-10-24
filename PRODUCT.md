# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Name

Action Shield

## Stack

Next.js App Router, React, TypeScript, Tailwind CSS v4, and Lucide icons. Node.js route handlers provide local preview, mock commit, and activity APIs. No hosting target is specified.

## Users

People reviewing high-stakes actions proposed by themselves or an AI agent before commit.

## Product Purpose

Help people inspect likely consequences of a high-stakes action before taking it. Success means a reviewer can understand the proposed action, see meaningful risks, and make an explicit commit or cancel decision.

## Positioning

The product separates preview from commit so consequence checks happen before an external action can occur.

## Operating Context

The source brief calls out irreversible actions such as sending email, making payments, and deploying code. The first end-to-end example will use email.

## Capabilities and Constraints

- Phase 1: a full-stack email draft shield with editable intent, server-side risk preview, pre-flight review, explicit approval, mock commit, and an activity log.
- The public landing page explains the preview-before-commit mechanism and launches the email sandbox.
- Code and payment shields are visible as coming-soon modules and are not implemented action paths.
- Preview and commit are separate steps; preview does not produce an external side effect.
- No real email provider, payment API, or code runner is connected. The commit endpoint only records a simulated outcome.
- The local activity log stores subject, recipient summary, risk score, and disposition; it does not store message bodies.
- Evaluation should include whether preview catches risky actions and whether it creates false alarms.
- Risk categories, evaluation threshold, and future action domains remain open.

## Evidence on Hand

The user brief calls for a dry-run sandbox, a fully working email workflow, a pre-flight confirmation, risk meter, activity history, modular action domains, and mock APIs. No real email data, provider credentials, or integration assets were supplied.

## Product Principles

- Preview consequences before commit.
- Make risks explainable and tied to the proposed action.
- Keep the user's final approval explicit.
- Label synthetic examples and simulated outcomes clearly.
- Hold high-risk email drafts; require a conscious acknowledgement for warning-level mock commits.
- Keep the preview bound to the exact draft that was analyzed.

## Accessibility & Inclusion

No product-specific accessibility standard was specified. The prototype should use semantic controls, keyboard support, and readable contrast.
