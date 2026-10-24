---
name: Action Shield
description: A precise workspace for reviewing proposed high-stakes actions before commit.
colors:
  canvas: "#f6f8fb"
  surface: "#ffffff"
  surface-muted: "#f1f5f9"
  ink: "#142238"
  muted: "#5b6b80"
  line: "#dce4ed"
  accent: "#315fe8"
  primary-button: "oklch(54.6% .245 262.881)"
  primary-button-hover: "oklch(48.8% .243 264.376)"
  accent-hover: "#244dcc"
  accent-soft: "#e9efff"
  success: "#12765a"
  success-soft: "#e5f5ed"
  warning: "#a65d0b"
  warning-soft: "#fff3d8"
  danger: "#c13b45"
  danger-soft: "#fff0f0"
  terminal: "#101a2b"
  terminal-line: "#263449"
  dark-canvas: "#0b1220"
  dark-surface: "#121d2e"
  dark-surface-muted: "#19263a"
  dark-ink: "#e8eef7"
  dark-muted: "#a4b3c7"
  dark-line: "#2a3a51"
  dark-accent: "#7c9aff"
  dark-accent-hover: "#9ab0ff"
  dark-accent-soft: "#1d2d55"
  dark-success: "#67d2a8"
  dark-success-soft: "#14382f"
  dark-warning: "#f2bd64"
  dark-warning-soft: "#3b2c18"
  dark-danger: "#ff8990"
  dark-danger-soft: "#402329"
  dark-terminal: "#080e18"
  dark-terminal-line: "#263449"
typography:
  display:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: "clamp(3rem, 7vw, 5.4rem)"
    fontWeight: 600
    lineHeight: 0.99
    letterSpacing: "-0.065em"
  title:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: "30px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.045em"
  body:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  field: "9px"
  control: "12px"
  panel: "16px"
  feature: "22px"
spacing:
  control: "8px"
  panel: "16px"
  section: "24px"
  workspace: "32px"
components:
  button-primary:
    backgroundColor: "{colors.primary-button}"
    textColor: "#ffffff"
    rounded: "{rounded.control}"
    padding: "10px 16px"
  button-primary-hover:
    backgroundColor: "{colors.primary-button-hover}"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "12px 14px"
---

# Design System: Action Shield

## Overview

**Creative North Star: “The Consequence Console”**

Action Shield is an operate-mode developer console for inspecting a proposed action before it can be committed. Its visual language is precise and familiar: cool workspace surfaces, compact labels, clear hierarchy, and a restrained blue action color. Vercel and Linear are references for console clarity and navigation, not for copying their brands.

The email sandbox puts the action module, Shield Score, editable email intent, and consequence terminal in the first viewport. The terminal stays near-black as the instrument that makes the preview legible in both themes. The active workflow binds the preview to the exact draft, compares the original with the predicted outcome, blocks high-risk actions, and requires acknowledgement before recording a local simulation.

**Key Characteristics:**
- Developer-console clarity with compact, scannable information.
- Cool light and dark workspace surfaces with semantic status colors.
- A persistent near-black consequence terminal.
- Exact-draft review before any mock commit.

## Colors

The workspace uses cool blue-gray neutrals; blue marks actions and selection, while green, amber, and red carry status meaning. The terminal has its own dark surface in either theme.

### Primary
- **Console blue** (`{colors.accent}`): Active navigation, focused fields, and accent details. Primary CTA buttons currently use Tailwind blue-600 (`oklch(54.6% .245 262.881)`), with blue-700 hover (`oklch(48.8% .243 264.376)`); keep this implementation distinction explicit when extending the button system.

### Neutral
- **Cloud canvas and white surface** (`{colors.canvas}`, `{colors.surface}`): Page background and raised work surfaces in light mode.
- **Muted workspace surface** (`{colors.surface-muted}`): Secondary panels, table headers, and grouped field areas.
- **Navy ink, muted slate, and cool line** (`{colors.ink}`, `{colors.muted}`, `{colors.line}`): Main text, supporting labels, borders, and dividers.
- **Night canvas and layered surfaces** (`{colors.dark-canvas}`, `{colors.dark-surface}`, `{colors.dark-surface-muted}`): Dark theme workspace layers.
- **Near-black terminal** (`{colors.terminal}`, `{colors.dark-terminal}`): Consequence analysis surface in light and dark themes.

### Semantic colors
- **Success** (`{colors.success}`, `{colors.dark-success}`): Safe outcomes and completed local simulations.
- **Warning** (`{colors.warning}`, `{colors.dark-warning}`): Review-needed findings and acknowledgement state.
- **Danger** (`{colors.danger}`, `{colors.dark-danger}`): High-risk holds and blocked outcomes.

## Typography

**Display Font:** Arial, Helvetica, sans-serif
**Body Font:** Arial, Helvetica, sans-serif
**Label/Mono Font:** System monospace stack

**Character:** Neutral system sans keeps the workspace familiar and readable. Monospace is reserved for scores, identifiers, and terminal details.

### Hierarchy
- **Display** (600, `clamp(3rem, 7vw, 5.4rem)`, 0.99 line-height): Landing-page statement only.
- **Title** (600, 30px on small screens, 36px from medium widths on the email module heading): The active module title.
- **Body** (400, 14px base, 1.55 line-height): Main workspace copy and controls.
- **Labels** (10–12px, often uppercase with tracking): Section markers, metadata, and status labels.

## Layout

The email workspace has a persistent navigation rail at desktop widths and places the editable draft beside the consequence terminal at extra-large widths. At narrower widths, those panels stack; the module navigation moves above the workspace. The pre-flight dialog presents original draft and simulated outcome as two columns on medium screens and stacks them on smaller screens. Activity remains a horizontally scrollable table when its columns do not fit.

The landing page uses a centered content width and a two-column hero at large widths. Workspace spacing is compact, with panels and labels carrying more information than the promotional landing surface.

## Elevation & Depth

Depth comes mainly from surface contrast and thin borders. The consequence terminal is separated by its dark fill and a restrained shadow; the pre-flight dialog uses a stronger shadow to distinguish it from the workspace. Avoid adding shadows to every panel.

## Shapes

Fields use gently rounded 9px corners. Buttons and smaller controls use 12px corners; workspace cards use 16px corners, with the landing-page illustration using a slightly larger 22px radius. Borders are thin and cool-toned. Status badges are compact pills; the terminal's internal panels use rounded rectangles.

## Components

### Buttons
- Primary actions use a crisp Tailwind blue fill, white label, and compact 12px corners. Hover darkens the blue; disabled actions reduce opacity and show a blocked cursor.
- Secondary actions use a transparent or surface fill with a cool border. Navigation and text actions use the accent color or muted ink.
- Keyboard focus uses a visible amber outline with offset.

### Inputs and fields
- Text fields use the active surface, a one-pixel theme border, and 9px corners. Focus changes the border to the theme accent and adds a subtle accent ring.
- The email editor uses clear labels, concise helper copy, and a resizable message body.

### Navigation
- The workspace uses a compact sidebar with the current module highlighted on a soft accent surface. Future modules remain visibly marked “Soon.”
- A sticky workspace header carries breadcrumbs, local simulation status, and the theme toggle.

### Cards and containers
- Workspace panels use the active surface, a thin theme border, and consistent internal padding. The consequence terminal remains dark regardless of workspace theme.
- The Shield Score groups its numeric score, risk label, finding count, and progress bar as one summary.

### Consequence terminal
- Use a near-black canvas with monospace runtime details, restrained colored status labels, and readable consequence findings.
- Keep the terminal's role explicit: rule-based dry-run signals, not a guarantee of safety.

### Pre-flight review
- Show the exact original draft beside its predicted outcome, including the consequence summary and score.
- High-risk previews show a blocked state with no approval action. Safe and warning previews require explicit acknowledgement before the mock commit can be recorded.
- Any draft edit clears the prior preview and acknowledgement.

## Do's and Don'ts

- Do keep the preview visibly bound to the exact draft being reviewed.
- Do label the email and activity paths as local simulation; no real email is sent.
- Do keep success, warning, and danger colors tied to their corresponding states.
- Do retain a near-black consequence terminal in both themes.
- Don't imply that a score guarantees safety.
- Don't present the coming-soon code and payment modules as working action paths.
- Don't connect visual examples or labels to real email delivery or external execution.
