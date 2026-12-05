# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Dawid Piegza (owner) and colleagues. Colleagues' roles are not yet defined; record them when confirmed. The app is internal: the public visitors of the personal website are not its users.

## Product Purpose
An admin panel for managing Dawid Piegza's personal website (Home, About me, Contact content, and the Messages inbox). The public website is hosted elsewhere. Success means the owner and colleagues can read, act on, and keep the site's content current without touching code.

## Positioning
Open decision. Not yet established what distinguishes this panel from a generic CMS or admin template.

## Operating Context
- Repository: TanStack Start (React 19, file-based routing) with MUI and Tailwind; PostgreSQL via Drizzle ORM.
- Dev command: `npm run dev` (port 4000).
- Language: UI strings are bilingual, PL and ENG, switched with a toggle in the top bar. The code defaults to ENG, while the root page title and meta description are in Polish.
- Current routes: `/` (Home, currently empty). Navigation already links to `/about_me`, `/contact`, and `/messages`; these routes do not exist yet.

## Capabilities and Constraints
- Messages: contact messages are stored in the `contact_messages` table (email, message, created_at, read_at). Validation requires a valid email and a message of at least 10 characters, in both languages.
- Open decision: whether submissions come from a form inside this app or from the external public site. Not confirmed.
- Open decision: what actions the inbox supports beyond reading (for example mark as read, reply by email, delete). Not confirmed.
- No authentication exists in the codebase yet. Access control for an internal panel is an open decision.
- Theme: light and dark modes, toggled in the top bar.

## Brand Commitments
None confirmed by the user. Repository evidence (not yet confirmed as binding): name "Dawid Piegza", a "DP" monogram, title "Network administrator" (PL: "Administrator sieci"), location "Kraków, Poland".

## Evidence on Hand
- Owner photo: `public/me_main_photo.png`.
- Favicon: `public/favicon.ico`, `public/favicon.png`.
- No testimonials, client names, case studies, or metrics exist. Do not fabricate them.

## Product Principles
- Editing and reviewing content should be fast and unambiguous for non-developers.
- Every screen works in both Polish and English, with the same content in each language.
- Internal tooling favors clarity over decoration: the owner and colleagues should always know what state content is in.
