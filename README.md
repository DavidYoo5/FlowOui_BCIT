# FlowOui

A client portal for Canadian visa applications. Clients fill in their intake form, upload documents
from a checklist, and talk to their case team in Updates & Memo. Staff see all their clients, review
documents and intake forms, and invite new clients.

Built with Next.js (App Router) and React, styled with plain CSS using BEM. Every screen shows sample
data from [`src/data/sample-data.js`](src/data/sample-data.js).

## Run it

```bash
npm install      # once
npm run dev      # then open http://localhost:3000 (it opens on the sign-in page)
```

Sign in with any email and password to open the client side, or click **Open the staff portal**
under the sign-in form for the staff side. `npm run build` checks everything compiles,
`npm run lint` checks code style, and `npm run format` tidies the formatting.

## Who owns what

Each person owns **one reusable component** and **one page template**:

| Person | Component                                                        | Page template                                                                        | URL                                 |
| ------ | ---------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ----------------------------------- |
| David  | [CustomCard](src/components/patterns/custom-card/CustomCard.jsx) | [OverviewTemplate](src/components/templates/overview/OverviewTemplate.jsx)           | `/client`                           |
| Gurjot | [FactList](src/components/patterns/fact-list/FactList.jsx)       | [ProfileTemplate](src/components/templates/profile/ProfileTemplate.jsx)              | `/client/profile`, `/staff/profile` |
| Alice  | [StatsCard](src/components/patterns/stats-card/StatsCard.jsx)    | [ReviewQueueTemplate](src/components/templates/review-queue/ReviewQueueTemplate.jsx) | `/staff/review`                     |
| Hye    | [PageHeader](src/components/layouts/page-header/PageHeader.jsx)  | [ClientsTemplate](src/components/templates/clients/ClientsTemplate.jsx)              | `/staff/clients`                    |
| Jennie | [StatusPill](src/components/ui/StatusPill.jsx)                   | [InvitationsTemplate](src/components/templates/invitations/InvitationsTemplate.jsx)  | `/staff/invitations`                |

Everything else is shared by the group.

## How the code is organised

Components follow atomic design, loosely:

```
src/
├── app/                     One folder per URL. page.js gathers data and renders a template or components.
│   ├── auth/…               Sign in, sign up, forgot/reset password, accept invite
│   ├── client/…             The client side (layout.js adds the client sidebar)
│   └── staff/…              The staff side (layout.js adds the staff sidebar)
├── components/
│   ├── ui/                  Atoms: one basic control (Button, StatusPill, ProgressBar, Input, Avatar…)
│   ├── patterns/            Molecules/organisms built from ui/ (CustomCard, MemoBubble, ClientTable…)
│   ├── layouts/             The frame around pages (AppShell, SideNavBar, PageHeader, AuthLayout…)
│   └── templates/           Page templates: one whole page's layout, filled by props
├── data/
│   ├── sample-data.js       The people, documents, memos and clients every screen shows
│   ├── intake-steps.js      The intake questions (8 sections, 25 steps)
│   └── checklist-items.js   The documents each visa type needs
├── lib/                     Small helpers with no UI (class names, intake and checklist counts)
└── styles/                  Design tokens, reset, and motion (page entrances, hover and press effects)
```

Data flows one way, downwards:

```
sample-data.js  →  app/client/checklist/page.js  →  ChecklistTemplate  →  StatusPill, ProgressBar…
    (data)            (picks the data)                (lays out the page)     (display one piece each)
```

- **page.js** gets the data and passes it to a template or components. It's the only layer that knows
  where the data comes from.
- **Templates and components** receive everything as props. They don't know which page they're on,
  which is what lets them be reused.
- **No state.** Filters and tabs are links (`?tab=mine`, `?filter=memos`) that the page reads from the
  URL. Forms move to the next screen with Next's `<Form>`. The memo and request-changes windows use
  the browser's built-in popover. The only hook is `usePathname()` in the sidebar, to highlight the
  current page.

## CSS

- **BEM**: `.block`, `.block__element`, `.block--modifier`, e.g. `.card`, `.card__title`,
  `.card--borderless`.
- **One stylesheet per component**, next to it and imported by it (`Button.jsx` → `Button.css`).
- **Low specificity**: almost every selector is a single class. No IDs, no nesting chains.
- **Design tokens** in [`src/styles/tokens.css`](src/styles/tokens.css): colours, spacing and sizes
  as CSS variables, never raw values.
- **Mobile first**: base styles for phones, `@media (min-width: …)` for wider screens. The sidebar
  moves from the top to the left at 1024px.
