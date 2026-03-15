# 📊 Product Requirements Document (PRD)
# InsightBoard — AI-Built SaaS Analytics Dashboard

---

> **Built by:** Kutxagency
> **Contact:** +91 [7084499128]
> **Email:** [kutxai@zohomail.in]
> **GitHub:** github.com/[xkeerti11]
> **Version:** v1.0
> **Date:** March 2026
> **Status:** 🟢 Active Development
> **Build Method:** 100% AI-Assisted (VS Code + GitHub Copilot + Claude AI)

---

## 📋 Table of Contents

1. Product Overview
2. Target Users
3. Goals & Success Metrics
4. Complete Feature List
5. UI/UX Design System (AI se kaise banaye)
6. Tech Stack
7. AI Build Workflow (Step-by-Step)
8. Screen-by-Screen UI Prompts
9. Component-by-Component Code Prompts
10. Database Schema
11. API Routes
12. Deployment Guide
13. Cost Estimate
14. Timeline

---

## 1. 🧭 Product Overview

### Product Name
**InsightBoard** — Modern SaaS Analytics Dashboard

### Tagline
> "Track everything. Decide faster. Grow smarter."

### Problem Statement
Startup founders aur product teams ke paas ek unified dashboard nahi hota. Wo alag-alag tools mein data dekhte hain — spreadsheets, Google Analytics, CRM — jisse time waste hota hai aur decisions slow hote hain.

### Solution
Ek clean, modern SaaS platform jahan founders apne saare business metrics ek jagah dekh sakein — real-time charts, user management, aur settings — sab kuch ek hi dashboard mein.

### Unique Value
- Zero manual design — poora UI AI se banaya
- Vercel pe free deployment
- Scalable from day 1
- Professional look with shadcn/ui + Tailwind

---

## 2. 👥 Target Users

| User Type | Pain Point | Solution |
|---|---|---|
| Startup Founders | Multiple tools mein data scattered | Single unified dashboard |
| Product Managers | Feature usage track nahi hota | Analytics + funnel view |
| Growth Teams | Acquisition metrics confusing | Clean charts + filters |
| Solo Developers | Dashboard banana time consuming | AI se instantly ready |

---

## 3. 🎯 Goals & Success Metrics

### Business Goals
- MVP 6 hafte mein live karo
- Pehle 3 mahine mein 100 users
- 95%+ uptime maintain karo
- 2 second se kam page load time

### Technical KPIs
- Lighthouse Score: 90+
- Core Web Vitals: Pass
- Mobile Responsive: 100%
- Zero critical bugs at launch

---

## 4. ✅ Complete Feature List

### 4.1 Authentication System
- Email + Password signup/login
- Google OAuth (one-click)
- Forgot password (email reset)
- Protected routes (middleware)
- Role-based access: Admin / Member / Viewer
- Session management (JWT via Clerk)

### 4.2 Main Dashboard (Home)
- Welcome header with user name
- 4 KPI Metric Cards:
  - Total Users (with % change)
  - Monthly Revenue (MRR)
  - New Signups today
  - Churn Rate
- Line Chart: User growth (last 30 days)
- Bar Chart: Revenue by month
- Pie Chart: Traffic sources
- Date range filter: 7D / 30D / 90D / Custom
- Export button (CSV / PDF)

### 4.3 Analytics Page
- Detailed funnel chart
- Retention cohort table
- Top pages / features used
- Device breakdown (mobile/desktop)
- Geographic map (country-wise users)

### 4.4 User Management
- Table: All users list
- Search bar + filter by role/status
- Individual user profile view
- Assign / change roles
- Activate / Deactivate user
- Bulk actions: Export, Delete
- Pagination (20 per page)

### 4.5 Settings Panel
- Profile tab: Name, email, avatar upload
- Security tab: Change password, 2FA
- Notifications tab: Email alert preferences
- API tab: Generate / revoke API keys
- Team tab: Invite members via email
- Billing tab: Plan info (future)

### 4.6 Notifications
- Bell icon in header
- In-app notification dropdown
- Mark as read / clear all
- Email alerts for:
  - New user signup
  - Revenue milestone
  - Churn alert

### 4.7 Landing Page (Public)
- Hero section with CTA
- Features section (3-4 features)
- Pricing section (Free / Pro / Enterprise)
- Testimonials
- Footer with links

---

## 5. 🎨 UI/UX Design System (AI se Banao)

### Design Principles
- **Clean & Minimal:** White space ka use, no clutter
- **Dark sidebar:** Left sidebar dark (gray-900), content area white
- **Accent color:** Indigo/Violet (#6366f1)
- **Typography:** Inter font (Google Fonts)
- **Border radius:** rounded-lg (8px) everywhere
- **Shadows:** shadow-sm on cards

### Color Palette
```
Background:     #ffffff (white)
Sidebar:        #0f172a (slate-900)
Sidebar text:   #94a3b8 (slate-400)
Active nav:     #6366f1 (indigo-500)
Card border:    #e2e8f0 (slate-200)
Primary button: #6366f1 (indigo-500)
Text primary:   #0f172a (slate-900)
Text muted:     #64748b (slate-500)
Success green:  #10b981 (emerald-500)
Error red:      #ef4444 (red-500)
Warning amber:  #f59e0b (amber-500)
```

### Component Library
- **shadcn/ui** — Cards, Tables, Buttons, Forms, Dialogs
- **Recharts** — Line, Bar, Pie charts
- **Lucide React** — Icons
- **Tailwind CSS** — All styling

---

## 6. 🛠️ Tech Stack

### Frontend
| Tool | Version | Purpose |
|---|---|---|
| Next.js | 14 (App Router) | Full-stack framework |
| TypeScript | 5.x | Type safety |
| Tailwind CSS | 3.x | Styling |
| shadcn/ui | latest | UI components |
| Recharts | 2.x | Charts |
| Zustand | 4.x | State management |
| React Hook Form | 7.x | Form handling |
| Zod | 3.x | Validation |

### Backend
| Tool | Purpose |
|---|---|
| Next.js API Routes | Backend endpoints |
| Prisma ORM | Database queries |
| PostgreSQL (Supabase) | Main database |
| Upstash Redis | Caching |

### Auth & Security
| Tool | Purpose |
|---|---|
| Clerk | Auth (login, signup, OAuth) |
| Next.js Middleware | Route protection |

### DevOps
| Tool | Purpose |
|---|---|
| Vercel | Hosting + auto deploy |
| GitHub | Code repository |
| Supabase | Managed PostgreSQL |
| Sentry | Error monitoring |

---

## 7. 🤖 AI Build Workflow (VS Code + Copilot + Claude)

### Apna AI Setup
```
VS Code
  └── GitHub Copilot (subscription)
        └── Model: Claude Sonnet 3.7 (settings mein change karo)
  └── Copilot Chat (Ctrl+Shift+I)
        └── Yahan prompts daalo
```

### Model Change Kaise Karo
```
1. VS Code open karo
2. Ctrl + Shift + I (Copilot Chat)
3. Chat box ke upar model selector pe click karo
4. "Claude Sonnet 3.7" select karo
5. Ab Claude AI se seedha VS Code mein baat karo
```

### AI Build Strategy
```
Step 1: Project setup ka prompt do
Step 2: Layout/shell banwao (sidebar + header)
Step 3: Har ek page alag-alag banwao
Step 4: Components ek-ek karke banwao
Step 5: API routes banwao
Step 6: Database connect karo
Step 7: Test karo, bugs fix karo
Step 8: Vercel pe deploy karo
```

### Golden Rule
> Ek baar mein ek kaam. Poora project ek saath mat maango.
> "Sirf dashboard page banao" — YE SAHI HAI
> "Poora project banao" — YE GALAT HAI

---

## 8. 🖥️ Screen-by-Screen UI Prompts

### Copilot Chat mein ye prompts paste karo:

---

### PROMPT 1 — Project Setup
```
Create a new Next.js 14 project with TypeScript, Tailwind CSS, and shadcn/ui.
Set up the following folder structure:
- app/(auth)/sign-in/page.tsx
- app/(auth)/sign-up/page.tsx
- app/(dashboard)/layout.tsx
- app/(dashboard)/dashboard/page.tsx
- app/(dashboard)/analytics/page.tsx
- app/(dashboard)/users/page.tsx
- app/(dashboard)/settings/page.tsx
- components/ui/ (shadcn components)
- components/dashboard/ (custom components)
- lib/utils.ts
- lib/prisma.ts
Install these dependencies: clerk, prisma, recharts, lucide-react, zustand, zod, react-hook-form
```

---

### PROMPT 2 — Dashboard Layout (Sidebar + Header)
```
Create a professional SaaS dashboard layout in Next.js 14 with:

SIDEBAR (left, fixed, dark):
- Width: 240px
- Background: slate-900 (#0f172a)
- Logo at top: "InsightBoard" with a chart icon
- Navigation links with Lucide icons:
  * Dashboard (LayoutDashboard icon)
  * Analytics (BarChart2 icon)
  * Users (Users icon)
  * Settings (Settings icon)
- Active link: indigo-500 background, white text
- Inactive link: slate-400 text, hover slate-700 bg
- User profile at bottom (avatar + name + email)

HEADER (top, fixed):
- Background: white
- Border bottom: slate-200
- Left: Page title (dynamic)
- Right: Search bar + Bell icon (notifications) + User avatar dropdown

CONTENT AREA:
- Left margin: 240px (sidebar width)
- Top margin: 64px (header height)
- Background: slate-50
- Padding: 24px

Use Tailwind CSS only. Make it fully responsive. Export as DashboardLayout component.
```

---

### PROMPT 3 — Main Dashboard Page
```
Create a Next.js dashboard home page with these sections using Tailwind CSS and shadcn/ui:

1. PAGE HEADER:
   - Title: "Dashboard"
   - Subtitle: "Welcome back, Keerti Singh"
   - Date range selector (7D, 30D, 90D buttons)
   - Export CSV button (outline style)

2. METRIC CARDS ROW (4 cards):
   Card 1 - Total Users:
   - Value: "12,847"
   - Change: "+12.5% from last month" (green)
   - Icon: Users (indigo bg)
   
   Card 2 - Monthly Revenue:
   - Value: "₹2,45,000"
   - Change: "+8.2% from last month" (green)
   - Icon: DollarSign (green bg)
   
   Card 3 - New Signups:
   - Value: "284"
   - Change: "+3.1% from last week" (green)
   - Icon: UserPlus (blue bg)
   
   Card 4 - Churn Rate:
   - Value: "2.4%"
   - Change: "-0.5% from last month" (green, down is good)
   - Icon: TrendingDown (red bg)

3. CHARTS ROW (2 charts side by side):
   Left chart (60% width):
   - Title: "User Growth"
   - Recharts LineChart
   - X-axis: Jan to Dec months
   - Y-axis: 0 to 15000
   - Smooth curve, indigo color (#6366f1)
   - Gradient fill below line
   - Tooltip on hover
   
   Right chart (40% width):
   - Title: "Revenue by Month"
   - Recharts BarChart
   - X-axis: last 6 months
   - Bar color: indigo-500
   - Tooltip with ₹ format

4. BOTTOM ROW (2 sections):
   Left (60%): Recent Activity Table
   - Columns: User, Action, Date, Status
   - 5 sample rows
   - Status badge (green/red/yellow)
   
   Right (40%): Traffic Sources Pie Chart
   - Recharts PieChart
   - Sources: Organic, Direct, Social, Email
   - Colors: indigo, violet, blue, cyan
   - Legend below chart

Use dummy/hardcoded data. Make all cards have shadow-sm and rounded-lg.
```

---

### PROMPT 4 — Users Management Page
```
Create a Users Management page in Next.js with Tailwind CSS and shadcn/ui:

1. PAGE HEADER:
   - Title: "User Management"
   - Total count badge: "2,847 users"
   - "Invite User" button (indigo, primary)

2. FILTERS BAR:
   - Search input (placeholder: "Search by name or email...")
   - Role filter dropdown: All / Admin / Member / Viewer
   - Status filter dropdown: All / Active / Inactive
   - Date joined filter

3. USERS TABLE:
   Columns:
   - Checkbox (bulk select)
   - User (avatar + name + email)
   - Role (badge: Admin=indigo, Member=blue, Viewer=gray)
   - Status (badge: Active=green, Inactive=red)
   - Joined Date
   - Last Active
   - Actions (three-dot menu: View, Edit Role, Deactivate, Delete)
   
   Features:
   - Sortable columns (click header to sort)
   - Row hover: slate-50 background
   - Bulk action bar (shows when checkboxes selected)
   - Pagination: "Showing 1-20 of 2847" with prev/next

4. BULK ACTION BAR (shows on selection):
   - "X users selected"
   - Export Selected button
   - Deactivate Selected button
   - Delete Selected button (red, with confirm dialog)

Use dummy data array of 10 users. Make table scrollable on mobile.
```

---

### PROMPT 5 — Settings Page
```
Create a Settings page in Next.js with tab navigation using shadcn/ui Tabs:

TAB 1 — Profile:
- Avatar upload (circular, with edit button)
- Form fields: Full Name, Email (disabled), Bio
- "Save Changes" button

TAB 2 — Security:
- Change Password form: Current, New, Confirm
- Two-Factor Authentication toggle
- Active sessions list (device, location, last active)
- "Sign out all devices" button (red)

TAB 3 — Notifications:
- Toggle switches for:
  * Email: New user signup
  * Email: Weekly digest
  * Email: Revenue alerts
  * Email: Security alerts
  * In-app: All notifications
- Save preferences button

TAB 4 — API Keys:
- Table of existing keys: Name, Key (masked), Created, Last Used, Actions
- "Generate New Key" button
- Copy key button
- Revoke key button (with confirmation)

TAB 5 — Team:
- Current team members table: Avatar, Name, Email, Role, Actions
- "Invite Member" form: Email input + Role select + Send Invite button
- Pending invitations section

Style all tabs with shadcn/ui components and Tailwind CSS.
```

---

### PROMPT 6 — Login Page (Auth)
```
Create a beautiful login page for a SaaS product called "InsightBoard":

LAYOUT:
- Split screen: Left 50% = marketing, Right 50% = form
- Left side:
  * Dark background (slate-900)
  * Large logo + product name "InsightBoard"
  * Tagline: "Track everything. Decide faster."
  * 3 feature bullets with checkmark icons
  * Subtle grid pattern background
- Right side:
  * White background
  * Centered form (max-width 400px)
  * "Welcome back" heading
  * Subtitle: "Sign in to your account"

FORM:
- Google Sign In button (full width, with Google icon)
- Divider: "or continue with email"
- Email input
- Password input (with show/hide toggle)
- "Remember me" checkbox + "Forgot password?" link
- "Sign In" button (indigo, full width)
- Footer: "Don't have an account? Sign up"

Make it pixel-perfect. Use Tailwind CSS only. Add smooth focus states.
```

---

### PROMPT 7 — Landing Page
```
Create a professional SaaS landing page for "InsightBoard" analytics dashboard:

1. NAVBAR:
   - Logo left
   - Links center: Features, Pricing, About
   - Right: "Sign In" (ghost) + "Get Started Free" (indigo button)
   - Sticky on scroll with backdrop blur

2. HERO SECTION:
   - Badge: "Now in Beta — Free to use"
   - Headline: "The Analytics Dashboard Built for Modern Startups"
   - Subheadline: "Track users, revenue, and growth metrics in real-time. No setup required."
   - CTA buttons: "Get Started Free" (indigo) + "See Demo" (outline)
   - Hero image: Browser mockup showing dashboard screenshot
   - Background: subtle gradient (white to slate-50)

3. FEATURES SECTION:
   - Title: "Everything you need to grow"
   - 6 feature cards (2x3 grid):
     * Real-time Analytics
     * User Management
     * Revenue Tracking
     * Team Collaboration
     * API Access
     * Secure & Private

4. STATS SECTION:
   - Dark background (slate-900)
   - 3 stats: "10,000+ Users", "₹50Cr+ Tracked", "99.9% Uptime"

5. PRICING SECTION:
   - 3 cards: Free / Pro / Enterprise
   - Free: ₹0/month, 1 project, 1000 users
   - Pro: ₹999/month, unlimited projects, 50k users
   - Enterprise: Custom pricing

6. FOOTER:
   - Logo + tagline
   - Links: Product, Company, Legal
   - Social icons
   - Copyright: "Built by Keerti Singh"

Use Tailwind CSS. Make fully responsive.
```

---

## 9. 🧩 Component Prompts

### Metric Card Component
```
Create a reusable MetricCard React component with these props:
- title: string
- value: string
- change: string (e.g., "+12.5%")
- changeType: "positive" | "negative" | "neutral"
- icon: LucideIcon
- iconBgColor: string

Style: white bg, rounded-lg, shadow-sm, p-6, border slate-200
Show icon in colored circle top-right
Value in large bold text (text-2xl font-bold)
Change with up/down arrow icon, green if positive, red if negative
TypeScript props interface required.
```

### Chart Component
```
Create a reusable LineChart component using Recharts:
- Props: data (array), title, color, height
- Smooth curved line (type="monotone")
- Gradient fill below line (same color, 20% opacity)
- Custom tooltip showing value + date
- X-axis: month labels
- Y-axis: formatted numbers (1k, 10k etc.)
- Responsive container
- Grid lines: slate-100 color
- No border around chart
TypeScript props required.
```

---

## 10. 🗄️ Database Schema

```prisma
// schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id            String    @id @default(cuid())
  clerkId       String    @unique
  email         String    @unique
  name          String?
  avatar        String?
  role          Role      @default(MEMBER)
  isActive      Boolean   @default(true)
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
  lastActiveAt  DateTime?
  orgId         String?
  organization  Organization? @relation(fields: [orgId], references: [id])
}

model Organization {
  id        String   @id @default(cuid())
  name      String
  plan      Plan     @default(FREE)
  ownerId   String
  users     User[]
  metrics   Metric[]
  apiKeys   ApiKey[]
  createdAt DateTime @default(now())
}

model Metric {
  id        String   @id @default(cuid())
  orgId     String
  date      DateTime
  dau       Int      @default(0)
  revenue   Float    @default(0)
  signups   Int      @default(0)
  churn     Float    @default(0)
  org       Organization @relation(fields: [orgId], references: [id])
  createdAt DateTime @default(now())
}

model ApiKey {
  id          String   @id @default(cuid())
  name        String
  key         String   @unique
  orgId       String
  org         Organization @relation(fields: [orgId], references: [id])
  lastUsedAt  DateTime?
  createdAt   DateTime @default(now())
  isActive    Boolean  @default(true)
}

enum Role {
  ADMIN
  MEMBER
  VIEWER
}

enum Plan {
  FREE
  PRO
  ENTERPRISE
}
```

---

## 11. 🔌 API Routes Prompts

### Copilot Chat mein ye prompts do:

```
Create a Next.js API route at app/api/metrics/route.ts that:
- GET: Returns metrics for last 30 days for the logged-in org
- Auth check using Clerk's auth() helper
- Query using Prisma
- Returns: { dau, revenue, signups, churn, chartData[] }
- Error handling with proper HTTP status codes
- TypeScript types for request/response
```

```
Create a Next.js API route at app/api/users/route.ts that:
- GET: Returns paginated list of users (page, limit, search, role params)
- POST: Creates/invites a new user
- Auth check: only ADMIN role can access
- Uses Prisma for DB queries
- Returns: { users[], total, page, totalPages }
```

---

## 12. 🚀 Deployment Guide (Vercel)

### Step 1 — GitHub pe Push Karo
```bash
git init
git add .
git commit -m "feat: initial SaaS dashboard"
git remote add origin https://github.com/[YOUR_USERNAME]/insightboard.git
git push -u origin main
```

### Step 2 — Supabase Setup
```
1. supabase.com pe jaao → New Project banao
2. Settings → Database → Connection string copy karo
3. Format: postgresql://postgres:[PASSWORD]@[HOST]:5432/postgres
```

### Step 3 — Clerk Setup
```
1. clerk.com pe jaao → New Application banao
2. Next.js select karo
3. API Keys copy karo:
   - NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY
   - CLERK_SECRET_KEY
```

### Step 4 — Vercel Deploy
```
1. vercel.com pe jaao
2. "Add New Project" → GitHub repo import karo
3. Environment Variables add karo:
   DATABASE_URL=postgresql://...
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_...
   CLERK_SECRET_KEY=sk_...
   NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
4. Deploy click karo
5. Done! Live URL mil jaayegi
```

### Step 5 — Database Migration
```bash
npx prisma generate
npx prisma db push
```

---

## 13. 💰 Cost Estimate

| Service | Free Tier | Paid |
|---|---|---|
| Vercel (hosting) | Free forever (hobby) | $20/mo (pro) |
| Supabase (database) | 500MB free | $25/mo |
| Clerk (auth) | 10,000 users free | $25/mo |
| Upstash Redis | 10k req/day free | $10/mo |
| Domain (.com) | — | $10/year |
| **Total MVP** | **$0/month** | ~$80/mo |

---

## 14. 🗓️ Timeline (AI-Assisted)

| Day | Task | AI Tool |
|---|---|---|
| Day 1 | Project setup + folder structure | Copilot Chat |
| Day 2 | Sidebar + Header layout | Copilot (Claude model) |
| Day 3 | Dashboard home page + metric cards | Copilot Chat |
| Day 4 | Charts (line + bar + pie) | Copilot Chat |
| Day 5 | Users management page | Copilot Chat |
| Day 6 | Settings page (all tabs) | Copilot Chat |
| Day 7 | Auth pages (login + signup) | Copilot Chat |
| Day 8 | Landing page | Copilot Chat |
| Day 9 | Prisma schema + DB connect | Claude.ai |
| Day 10 | API routes | Claude.ai |
| Day 11 | Clerk auth integration | Claude.ai |
| Day 12 | Bug fixing + polish | Both |
| Day 13 | Vercel deployment | Vercel CLI |
| Day 14 | Testing + final fixes | Both |

**Total: 2 weeks — Full professional SaaS dashboard, 100% AI built!**

---

## 15. 📝 How to Use This PRD with AI

### VS Code mein Copilot Chat kholne ka shortcut
```
Ctrl + Shift + I  →  Copilot Chat opens
```

### Model change karna
```
Chat mein upar model dropdown → "Claude Sonnet 3.7" select karo
```

### Best Practices for AI Prompting
1. Ek baar mein ek component/page maango
2. Design details clearly specify karo (colors, sizes)
3. TypeScript maango hamesha
4. "Using Tailwind CSS and shadcn/ui" hamesha likhte raho
5. Error aaye toh error message copy karke paste karo
6. "Fix this error:" likhke error do — Claude fix kar dega

### Agar Code Kaam Na Kare
```
VS Code mein Copilot Chat open karo
Error message paste karo
Likho: "Fix this error in my Next.js app"
Claude solution dega
```

---

## 16. 📞 Contact & Credits

**Developer:** Kutxagency
**Phone:** +91 [7084499128]
**Email:** [kutxai@zohomail.in]
**GitHub:** github.com/[xkeeti11]
**LinkedIn:** linkedin.com/in/[keerti-singh-6a93793a8]

---

> *This PRD is designed for 100% AI-assisted development.*
> *Use every prompt in this document directly in VS Code Copilot Chat with Claude model.*
> *Built with passion by Keerti Singh* 🚀