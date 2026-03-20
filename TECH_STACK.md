# Tech Stack Documentation

## Technology Stack

| Technology | Version | Purpose |
|---|---|---|
| **Next.js** | 16.x (v14 App Router pattern) | React framework with App Router, SSR/SSG |
| **TypeScript** | ^5 | Type safety across all components and data |
| **Tailwind CSS** | ^4 | Utility-first CSS with CSS variable theming |
| **Radix UI** | Latest | Headless accessible UI primitives |
| **Recharts** | ^3 | Composable chart library for analytics |
| **date-fns** | ^4 | Date manipulation and formatting |
| **lucide-react** | Latest | Icon library |
| **class-variance-authority** | ^0.7 | Component variant management |
| **clsx + tailwind-merge** | Latest | Conditional class name utilities |

## Folder Structure

```
/home/user/blank-app/
├── app/                          # Next.js App Router
│   ├── globals.css               # Global styles, CSS variables (dark theme)
│   ├── layout.tsx                # Root layout with Sidebar
│   ├── page.tsx                  # Root redirect to /dashboard
│   └── (dashboard)/              # Route group (no URL segment)
│       ├── layout.tsx            # Dashboard group layout
│       ├── dashboard/page.tsx    # Main overview dashboard
│       ├── instagram/page.tsx    # Instagram Manager
│       ├── analytics/page.tsx    # Analytics with charts
│       ├── calendar/page.tsx     # Content Calendar
│       ├── competitors/page.tsx  # Competitor Tracker
│       └── news/page.tsx         # News Consolidator
├── components/
│   ├── layout/
│   │   └── Sidebar.tsx           # Navigation sidebar (collapsible)
│   └── ui/                       # Custom shadcn-style UI components
│       ├── badge.tsx
│       ├── button.tsx
│       ├── card.tsx
│       ├── dialog.tsx
│       ├── input.tsx
│       ├── popover.tsx
│       ├── scroll-area.tsx
│       ├── select.tsx
│       ├── separator.tsx
│       ├── tabs.tsx
│       └── textarea.tsx
├── lib/
│   ├── utils.ts                  # cn() utility function
│   └── mock-data.ts              # All mock data for all sections
├── types/
│   └── index.ts                  # All TypeScript interfaces
├── TECH_STACK.md                 # This file
└── package.json
```

## Component Conventions

### "use client" Directive
All interactive components use the `"use client"` directive at the top. This includes:
- Pages with `useState` / `useEffect` (all dashboard pages are client components)
- UI components wrapping Radix UI primitives (Dialog, Select, Tabs, Popover, etc.)
- The Sidebar (uses `usePathname` for active state)

### UI Component Pattern
Components follow the shadcn/ui pattern:
- Built on Radix UI primitives for accessibility
- Styled with Tailwind CSS utility classes
- Use CSS custom properties (var(--primary), etc.) for theming
- Accept standard HTML attributes via `React.forwardRef`

### Styling Conventions
- All theme colors use CSS custom properties defined in `globals.css`
- Dark theme applied globally via CSS variables (no Tailwind `dark:` prefix needed)
- Card backgrounds: `var(--card)` (#111118)
- Page backgrounds: `var(--background)` (#0a0a0f)
- Borders: `var(--border)` (#2a2a3e)
- Primary/accent: `var(--primary)` (#7c3aed - purple/violet)

## Key Setup Decisions

### App Router
Using Next.js App Router (not Pages Router) for:
- Nested layouts
- Route groups with `(dashboard)/` for shared layout
- Server Components by default (pages opt in to client with "use client")

### Dark Theme Configuration
Tailwind v4 uses CSS-based configuration instead of `tailwind.config.ts`.
Theme defined in `globals.css` using `@theme inline` block:
```css
@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
}
```
Dark theme CSS variables are defined once in `:root` — no `dark:` media query needed since the app is always dark.

### Mock Data Architecture
All mock data lives in `/lib/mock-data.ts` with TypeScript interfaces in `/types/index.ts`.
Data is imported directly into pages — no API calls needed for the demo.

### Route Group Pattern
`app/(dashboard)/` is a route group:
- The `(dashboard)` segment does NOT appear in URLs
- Pages are accessible as `/dashboard`, `/instagram`, `/analytics`, etc.
- The shared `layout.tsx` inside the group applies to all pages in the group

### Sidebar Layout
The Sidebar is placed in the root `app/layout.tsx` and is always visible across all pages.
It uses `usePathname()` to highlight the active navigation item.
It is collapsible — clicking "Collapse" reduces it to icon-only mode (16px wide → 64px).
