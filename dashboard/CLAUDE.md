# ContentHub Dashboard — CLAUDE.md

## Overview

ContentHub is a social media content management dashboard built for creators and agencies to manage Instagram posts, track analytics, plan content calendars, monitor competitors, and aggregate niche news.

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| **Next.js** | 15.2.2 | React framework with App Router |
| **React** | 19.x | UI library |
| **TypeScript** | 5.x | Type safety |
| **Tailwind CSS** | 3.4.x | Utility-first styling |
| **Radix UI** | Latest | Accessible headless components |
| **class-variance-authority** | 0.7.x | Component variant management |
| **clsx + tailwind-merge** | Latest | Conditional class utilities |
| **Recharts** | 2.15.x | Charts and data visualization |
| **Lucide React** | 0.474.x | Icon library |
| **date-fns** | 4.x | Date utilities |

---

## Folder Structure

```
dashboard/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── layout.tsx          # Root layout with Sidebar
│   │   ├── page.tsx            # Dashboard home page
│   │   ├── globals.css         # Global styles + CSS variables
│   │   ├── instagram/
│   │   │   └── page.tsx        # Instagram Manager
│   │   ├── analytics/
│   │   │   └── page.tsx        # Analytics Dashboard
│   │   ├── calendar/
│   │   │   └── page.tsx        # Content Calendar
│   │   ├── competitors/
│   │   │   └── page.tsx        # Competitor Tracker
│   │   └── news/
│   │       └── page.tsx        # News Consolidator
│   ├── components/
│   │   ├── layout/
│   │   │   └── Sidebar.tsx     # Collapsible sidebar navigation
│   │   └── ui/                 # Reusable UI components (shadcn-style)
│   │       ├── badge.tsx
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── dialog.tsx
│   │       ├── input.tsx
│   │       ├── label.tsx
│   │       ├── select.tsx
│   │       └── textarea.tsx
│   └── lib/
│       └── utils.ts            # cn() utility function
├── tailwind.config.ts
├── tsconfig.json
├── next.config.ts
└── package.json
```

---

## Component Conventions

### UI Components
- All UI components follow the **shadcn/ui pattern**: they are built on Radix UI primitives with Tailwind CSS styling
- Components use `forwardRef` and `displayName` for proper React integration
- Variants are managed with `class-variance-authority` (CVA)
- Class merging uses the `cn()` utility: `clsx` + `tailwind-merge`

### Page Components
- Pages are `"use client"` when they require interactivity (state, event handlers)
- Pages are Server Components by default unless client-side features are needed
- Each page has a consistent layout: header section → summary cards → main content

### Naming Conventions
- **Files**: PascalCase for components (`Sidebar.tsx`), lowercase for pages (`page.tsx`)
- **Components**: PascalCase (`PostCard`, `AddPostDialog`)
- **Types/Interfaces**: PascalCase with descriptive names (`PostStatus`, `CalendarPost`)
- **Utility functions**: camelCase (`formatRelativeTime`, `getTotalFollowers`)

---

## Design Decisions

### Dark Theme
- Global dark theme is enforced via `<html className="dark">` in root layout
- CSS variables in `globals.css` define all colors using HSL values
- Background: `hsl(222.2 84% 4.9%)` (very dark navy)
- Cards: `hsl(222.2 84% 7%)` (slightly lighter)
- Borders: `hsl(217.2 32.6% 17.5%)` (subtle)
- Accent: Purple (`hsl(263.4 70% 50.4%)`) for primary actions and active states

### Layout
- **Sidebar**: Collapsible with icon-only collapsed mode (16px) and full mode (256px)
- **Main content**: `flex-1 overflow-y-auto` to fill remaining space and scroll independently
- **Spacing**: Consistent `p-6` padding on all page containers with `space-y-6` for sections

### Data Strategy
- Currently uses **mock data** (static arrays) for all sections
- Data is defined at the module level in each page file
- Future integration points documented in each section below

---

## Section Details

### 1. Instagram Manager (`/instagram`)
- Manages posts in 4 states: **Scheduled**, **Draft**, **Published**, **Backlog**
- Post types: Photo, Video, Reel, Carousel, Story
- Add new posts via a Dialog modal with caption, type, status, scheduled date, and hashtags
- Displays engagement metrics (likes, comments) for published posts
- **Future**: Connect to Instagram Graph API for real publishing

### 2. Analytics (`/analytics`)
- Displays metrics: Total Impressions, Engagement Rate, Follower Growth, Comments
- Charts powered by **Recharts**: Bar chart (impressions by platform), Line chart (engagement rate), Multi-line chart (follower growth)
- Date range picker (7/14/30/90 days)
- Top performing posts table with sortable metrics
- **Future**: Integrate with **Metricool API** for real analytics data

### 3. Content Calendar (`/calendar`)
- Monthly calendar view built from scratch (no calendar library dependency)
- Multi-platform support: Instagram, YouTube, Twitter, Facebook
- Posts displayed as colored chips on each day
- Platform filter toggles with visual feedback
- Today highlighted with purple indicator
- **Future**: Drag-and-drop rescheduling, click to edit posts

### 4. Competitor Tracker (`/competitors`)
- Track multiple competitors across platforms (Instagram, YouTube, Twitter)
- Sortable table: followers, engagement rate, post frequency, growth trend
- Mini sparkline charts (Recharts) for follower growth trends
- Expandable detail panel showing per-account breakdown
- Add competitor via modal
- **Future**: Integrate with SocialBlade API or similar for real public data

### 5. News Consolidator (`/news`)
- Aggregates content creation and social media industry news
- Filter by topic: Tools, Research, Business, Community, Trends
- Full-text search across headlines, summaries, and sources
- Relative timestamps and read-time estimates
- "New" badge for recent articles
- RSS Sources listed at bottom of feed
- **Future**: Implement server-side RSS feed parsing (e.g., with `rss-parser` npm package)

---

## Getting Started

```bash
cd dashboard
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Future Enhancements

- [ ] Authentication (NextAuth.js or Clerk)
- [ ] Database integration (Supabase or PlanetScale)
- [ ] Metricool API integration for real analytics
- [ ] Instagram Graph API for post publishing
- [ ] RSS feed server-side parsing
- [ ] Drag-and-drop calendar
- [ ] Dark/light theme toggle
- [ ] Mobile-responsive sidebar drawer
- [ ] Notifications system
- [ ] Multi-workspace/team support
