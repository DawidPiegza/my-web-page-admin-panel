---
version: 1
slug: 'src-routes-index-tsx'
primary_target: 'src/routes/index.tsx'
related_targets: []
---

# Home page

## Surface

Route `/`, mode Operate. Internal overview for Dawid and colleagues, orienting them to the website-content and contact-message areas.

## Constraints

Preserve the incumbent MUI theme and shared navbar/footer. Keep all UI in Polish and English. Do not invent counts or activity, and do not link to routes that do not exist; the home page is an informational overview until destination routes are implemented.

## Direction contract

THESIS: A calm orientation page shows what the panel covers; refuse the empty dashboard's invented metrics and dead shortcuts.

OWN-WORLD: Keep the existing Inter typography, blue accent, slate surfaces, borders, and MUI component language in both themes. No global style changes.

STORY: The team quickly understands that this panel covers website content and messages, without mistaking planned sections for working destinations.

FIRST VIEWPORT: Under the existing top bar, use a centered content width with a strong page title and one-line explanation. Place the section list on the left and a short panel-introduction block on the right; stack them on narrow screens.

FORM: Selected “Przegląd obszarów”, position 7 of 7 grounded structures; seed:2613c40db8520354.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Open decisions

The underlying content and messages routes are not implemented. This surface must not imply that they are clickable or show unavailable message data.
