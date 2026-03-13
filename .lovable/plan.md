

# eAnumati - Smart Environmental Clearance Portal

## Build Strategy

This is a massive app. We will build it in **Phase 1** now — the complete UI shell with all 4 role-based dashboards, authentication pages, and routing. Backend (Supabase) will be wired in a follow-up phase.

**Framework**: React + Vite + React Router (Lovable does not support Next.js)

---

## Design System

**Color palette** (from logo):
- Forest Green: `hsl(150, 40%, 22%)` — primary
- Bright Green: `hsl(142, 71%, 45%)` — accent/success
- Dark Teal: `hsl(175, 50%, 20%)` — sidebar backgrounds
- Cyan Blue: `hsl(190, 80%, 50%)` — highlights/links
- White: backgrounds, card surfaces

**Visual style**:
- Glassmorphism cards (`backdrop-blur-xl bg-white/10 border border-white/20`)
- Gradient headers (forest green → teal → cyan)
- Soft shadows, large spacing, rounded corners
- Smooth CSS animations (fade-in, scale-in)

---

## File Structure

```text
src/
├── components/
│   ├── layouts/
│   │   ├── DashboardLayout.tsx       # Sidebar + header + main area
│   │   ├── ProponentSidebar.tsx
│   │   ├── ScrutinySidebar.tsx
│   │   ├── MomSidebar.tsx
│   │   └── AdminSidebar.tsx
│   ├── shared/
│   │   ├── StatsCard.tsx
│   │   ├── StatusBadge.tsx
│   │   ├── TimelineTracker.tsx
│   │   ├── GlassCard.tsx
│   │   └── GradientHeader.tsx
│   └── ui/ (existing shadcn)
├── pages/
│   ├── Index.tsx                     # Landing page
│   ├── auth/
│   │   ├── Login.tsx
│   │   └── Register.tsx
│   ├── proponent/
│   │   ├── Dashboard.tsx
│   │   ├── ApplyProject.tsx
│   │   ├── MyApplications.tsx
│   │   ├── Timeline.tsx
│   │   └── Payment.tsx
│   ├── scrutiny/
│   │   ├── Dashboard.tsx
│   │   ├── PendingApplications.tsx
│   │   └── ReviewApplication.tsx
│   ├── mom/
│   │   ├── Dashboard.tsx
│   │   ├── MeetingList.tsx
│   │   └── GenerateMom.tsx
│   └── admin/
│       ├── Dashboard.tsx
│       ├── Users.tsx
│       ├── Applications.tsx
│       ├── Meetings.tsx
│       └── Logs.tsx
├── lib/
│   └── mockData.ts                   # Demo data for all roles
└── App.tsx                           # All routes
```

---

## What Gets Built (Phase 1)

### 1. Landing Page
- Hero with gradient background, logo, tagline "Smart Environmental Clearance Portal"
- Feature cards with glassmorphism
- CTA buttons → Login / Register

### 2. Auth Pages
- Login: Email OTP form (UI only, no Supabase yet)
- Register: Name, email, organization, role selector (4 roles)
- Mock auth context to simulate login and role-based redirect

### 3. Dashboard Layout
- Reusable `DashboardLayout` component with Shadcn Sidebar
- Each role gets its own sidebar with different menu items
- Gradient header bar with user greeting + role badge
- Collapsible sidebar with icons

### 4. Project Proponent Pages (5 pages)
- **Dashboard**: Stats cards (Total, Drafts, Submitted, Approved), recent applications table
- **Apply Project**: Multi-step form (Project Info → Documents → Review → Submit)
- **My Applications**: Table with status badges, view/timeline buttons
- **Timeline**: Visual step tracker (Submitted → Scrutiny → Meeting → Approved)
- **Payment**: Fee breakdown card, pay button, success state

### 5. Scrutiny Team Pages (3 pages)
- **Dashboard**: Stats (pending, reviewed, forwarded), pie chart, upcoming meeting card
- **Pending Applications**: Filterable table
- **Review**: Document viewer, action buttons (Approve/Reject/Request Doc/Forward to Meeting)

### 6. MoM Team Pages (3 pages)
- **Dashboard**: Meeting overview stats (Scheduled/In Progress/Completed)
- **Meeting List**: Table of meetings with status
- **Generate MoM**: Form to write meeting notes, generate/export placeholder

### 7. Admin Pages (5 pages)
- **Dashboard**: Overview stats (Users, Applications, Meetings, Pending), status chart
- **Users**: User table with role badges, role change dropdown
- **Applications**: All applications table with filters
- **Meetings**: Meetings overview
- **Logs**: Activity log table

---

## Technical Decisions

- **No Next.js** — using React + Vite + React Router (platform constraint)
- **No Framer Motion** — using Tailwind CSS animations (fade-in, scale-in, slide) to keep bundle small; can add Framer Motion later
- **Mock auth context** — `useAuth` hook with localStorage for role simulation; will replace with Supabase Auth later
- **Mock data** — all tables populated with realistic demo data
- **Logo** — stored as SVG/PNG in `public/` from the uploaded image
- **Responsive** — sidebar collapses on mobile, cards stack vertically

---

## Implementation Order

1. Design system (CSS variables, GlassCard, GradientHeader components)
2. Landing page
3. Auth pages + mock auth context
4. Dashboard layout + all 4 sidebars
5. Project Proponent pages
6. Scrutiny Team pages
7. MoM Team pages
8. Admin pages
9. Routing in App.tsx

This will be built across multiple implementation messages due to scale.

