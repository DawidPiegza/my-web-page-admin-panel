---
version: 1
slug: "src-routes-login-index-tsx"
primary_target: "src/routes/login/index.tsx"
related_targets: []
---

# Login page

## Surface

Route `/login/`, mode Operate. Authentication entry point for Dawid and colleagues before they reach the content and messages areas of the admin panel.

## Constraints

Preserve the incumbent MUI theme (Inter, blue accent, slate surfaces, shared navbar and footer) in both themes. Keep all UI copy in Polish and English, following the language context. Do not invent auth behavior, "forgot password", or "remember me" features that the product does not have. Do not show product or account data on this page.

## Direction contract

THESIS: One calm sign-in form that is the only thing to act on; refuse the split-screen marketing login with decorative art and brand slogans.

OWN-WORLD: The existing Inter typography, blue #2563EB primary button, slate paper and border tokens from the theme, and the same heading scale used on the home page. No new colors, shadows, or gradients.

STORY: The visitor understands this is the panel's sign-in, enters an email and password, and gets clear inline feedback for anything missing or malformed.

FIRST VIEWPORT: Under the top bar, a single narrow column (about 400px) centered horizontally. A bordered panel holds an h1 title, one line of explanation, two fields stacked with even spacing, and a full-width primary button as the only strong action.

FORM: Single centered sign-in column; seed: none (pinned) "prostą, schludną stronę logowania".

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Open decisions

No authentication backend exists in the repository. The submit action validates the form and reports that sign-in is not connected yet, until an auth service is chosen.
