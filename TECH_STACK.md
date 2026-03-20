# ContentCMS — Tech Stack & Project Documentation

## Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Framework | Next.js | 16.x |
| Language | TypeScript | 5.x |
| Styling | Tailwind CSS | 4.x |
| UI Primitives | Radix UI | latest |
| Charts | Recharts | 3.x |
| Date Utilities | date-fns | 4.x |
| Icons | Lucide React | latest |
| Class Merging | clsx + tailwind-merge | latest |

---

## Folder Structure

```
blank-app/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout — global dark theme, sidebar wrapper
│   ├── page.tsx                  # Root page — redirects to /instagram
│   ├── globals.css               # Global CSS variables and dark theme tokens
│   └── (dashboard)/              # Route group (no URL segment)
│       ├── instagram/page.tsx    # Instagram Manager
│       ├── analytics/page.tsx    # Analytics Dashboard
│       ├── calendar/page.tsx     # Content Calendar
│       ├── competitors/page.tsx  # Competitor Tracker
│       └── news/page.tsx         # News Consolidator
├── components/
│   ├── layout/
│   │   └── Sidebar.tsx           # Collapsible sidebar navigation
│   └── ui/                       # Reusable UI primitives (shadcn-style)
│       ├── badge.tsx
│       ├── button.tsx
│       ├── card.tsx
│       ├── dialog.tsx
│       ├── input.tsx
│       ├── popover.tsx
│       ├── select.tsx
│       ├── separator.tsx
│       ├── tabs.tsx
│       └── textarea.tsx
├── lib/
│   ├── utils.ts                  # cn() utility (clsx + tailwind-merge)
│   └── mock-data.ts              # Typed mock data for all dashboard sections
├── types/
│   └── index.ts                  # Shared TypeScript interfaces
├── public/                       # Static assets
├── TECH_STACK.md                 # This file
├── package.json
├── tsconfig.json
├── next.config.ts
└── tailwind.config (inline via postcss)
```

---

## Component Conventions

### UI Components (`components/ui/`)
- Built on **Radix UI primitives** with Tailwind CSS styling
- Follow the **shadcn/ui** pattern: each file exports named components
- Use `cn()` from `@/lib/utils` for conditional class merging
- All interactive components include `"use client"` directive
- CSS variables used for theming (no hardcoded colors in components)

### Page Components (`app/(dashboard)/*/page.tsx`)
- All pages are **Client Components** (`"use client"`) to support interactivity
- Each page is self-contained with its own state management
- Data is imported from `@/lib/mock-data` (ready to swap with API calls)
- Pages follow a consistent layout: Header → Controls → Content

### Naming Conventions
- Components: PascalCase (`PostCard`, `KPICard`)
- Files: camelCase for utilities (`mock-data.ts`, `utils.ts`)
- Types: PascalCase interfaces (`InstagramPost`, `Competitor`)
- CSS Variables: kebab-case (`--primary`, `--muted-foreground`)

---

## Dark Theme Configuration

### CSS Variables (defined in `app/globals.css`)
```css
:root {
  --background: #0a0a0f;          /* Page background */
  --foreground: #f1f1f3;          /* Primary text */
  --card: #111118;                /* Card background */
  --card-foreground: #f1f1f3;     /* Card text */
  --primary: #7c3aed;             /* Purple accent (CTAs, active states) */
  --secondary: #1e1e2e;           /* Subtle backgrounds */
  --muted: #1a1a2e;               /* Muted elements */
  --muted-foreground: #71718a;    /* Muted text */
  --border: #2a2a3e;              /* Border color */
  --input: #1e1e2e;               /* Input background */
  --ring: #7c3aed;                /* Focus ring */
}
```

The `dark` class is set on the `<html>` element in `app/layout.tsx` to ensure global dark mode.

---

## Key Setup Decisions

### 1. Next.js App Router
Chosen for its file-based routing, server/client component separation, and route groups. The `(dashboard)` route group allows shared layout context without affecting URL paths.

### 2. Route Groups
The `(dashboard)` group keeps all dashboard pages organized without adding a `/dashboard` URL prefix. Routes are: `/instagram`, `/analytics`, `/calendar`, `/competitors`, `/news`.

### 3. Client Components
All dashboard pages use `"use client"` to enable React state for interactivity (tabs, dialogs, filters, sorting). In a production app, data fetching would happen in Server Components and interactive UI would be extracted into client leaf components.

### 4. Radix UI Primitives (without shadcn CLI)
Instead of running `shadcn init`, the Radix UI packages are installed directly and styled with Tailwind. This gives full control over theming while keeping the accessible, headless component behavior of Radix.

### 5. CSS Variables for Theming
All colors reference CSS variables (`var(--primary)`, `var(--border)`, etc.) rather than Tailwind color tokens. This makes theme switching straightforward and keeps the design system consistent.

### 6. Mock Data Architecture
All mock data is typed and lives in `lib/mock-data.ts`. Each page imports only what it needs. This pattern makes it easy to replace mock data with real API calls without changing component code.

### 7. Recharts for Data Visualization
Recharts is used for the Analytics dashboard charts (BarChart, LineChart). All chart components use `ResponsiveContainer` for fluid resizing and custom tooltip components for consistent dark-theme styling.

---

## Dashboard Sections

| Section | Route | Key Features |
|---------|-------|-------------|
| Instagram Manager | `/instagram` | Tabbed view (Scheduled/Drafts/Published/Backlog), Add post dialog, card grid |
| Analytics | `/analytics` | KPI cards, bar + line charts (Recharts), top posts table, Metricool integration placeholder |
| Content Calendar | `/calendar` | Monthly calendar grid, platform-colored chips, popover post details, platform filters |
| Competitor Tracker | `/competitors` | Sortable table, competitor cards, add competitor form, recent posts panel |
| News Consolidator | `/news` | RSS feed cards, category filters, search, source avatars, refresh button |

---

## Adding Real Data

To connect real APIs, replace the mock data imports in each page:

```typescript
// Before (mock):
import { mockInstagramPosts } from "@/lib/mock-data";

// After (API route):
const posts = await fetch("/api/instagram/posts").then(r => r.json());
```

For the Analytics section, integrate the [Metricool API](https://metricool.com) to pull real metrics. For News, configure RSS feed URLs and use a server-side RSS parser (e.g., `rss-parser` npm package) in a Next.js API route.
