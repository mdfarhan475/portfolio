# Production Personal Portfolio & Admin Platform

**Live Deployed Application:** [https://portfolio-eosin-tau-67.vercel.app](https://portfolio-eosin-tau-67.vercel.app)

A database-backed, responsive personal portfolio web application built with **Next.js App Router**, **TypeScript**, **Tailwind CSS**, **Drizzle ORM (SQLite / Turso LibSQL)**, and **JWT session authentication**.

---

## Key Features

### Public-Facing Interface
- **Adaptive Hero & Navigation**: Sticky glassmorphic navigation bar collapsing into an accessible mobile drawer, dynamic typing role switcher, interactive engineering console, and downloadable/printable resume (`/resume`).
- **Interactive Experience & Education Timeline**: Chronological career and academic milestones with category filters (`All`, `Experience`, `Education`) and expandable impact highlights.
- **Filterable Project Showcase**: Live search + multi-tag intersection filtering, interactive Quick-View Modal + dedicated `/projects/[slug]` case study routes with Markdown architecture notes, challenges faced, live demo & GitHub links, and view counters.
- **Technical Blog / Articles**: Markdown-rendered technical articles (`/blog` and `/blog/[slug]`) with syntax-highlighted code blocks, copy-to-clipboard buttons, estimated reading time calculation, category tag filtering, and view tracking.
- **GitHub Integration (Bonus)**: Live public repositories and a 26-week contribution activity heatmap fetched via the GitHub REST / GraphQL API (`/api/github`).
- **Theme Engine**: Light / Dark mode toggle with automatic OS `prefers-color-scheme` detection and zero-flash initialization.
- **Public Contact Form**: Validated contact form persisting submissions directly to the database.

### Secure Admin Dashboard (`/admin`)
- **Authentication**: Password-hashed login (`bcryptjs`) with `HttpOnly` signed JWT sessions (`jose`) and server-side route guards on `/admin` and all `/api/admin/*` endpoints.
- **Analytics Overview**: Total page views, most-viewed project, most-viewed blog post, unread messages count, and view breakdown charts.
- **Full CRUD Management**:
  - **Projects**: Create, edit, delete, reorder, toggle featured/published, and upload cover images (`/api/upload`).
  - **Blog Posts**: Split-pane Markdown editor with live syntax-highlighted preview and auto-calculated reading time.
  - **Skills & Proficiency**: Manage skill categories, years of experience, and 0–100% proficiency meters.
  - **Timeline**: Manage Experience & Education milestones and bullet highlights.
  - **Message Inbox**: Read, mark as read/unread, reply, and delete contact form submissions.
  - **Site Profile**: Edit bio, typing roles, resume summary, contact email, and GitHub username.

---

## Tech Stack

- **Framework**: Next.js 16 (App Router, React 19, TypeScript)
- **Styling**: Tailwind CSS v4
- **Database**: Drizzle ORM + `@libsql/client` (local SQLite `file:local.db` or cloud Turso LibSQL)
- **Auth**: `jose` (HS256 JWT) + `bcryptjs`
- **Markdown**: `react-markdown`, `remark-gfm`, `rehype-highlight`, `highlight.js`
- **Icons**: `lucide-react`

---

## Local Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

Update `.env.local` as needed:
```env
DATABASE_URL="file:local.db"
DATABASE_AUTH_TOKEN=""
JWT_SECRET="replace-with-a-secure-random-64-char-secret"
ADMIN_EMAIL="mdfarhanshariarnirzon@gmail.com"
ADMIN_PASSWORD="Admin@12345"
ADMIN_NAME="Md Farhan Shariar Nirzon"
GITHUB_USERNAME="mdfarhan475"
GITHUB_TOKEN=""
```

### 3. Push Schema & Seed Database
The app automatically initializes and seeds an empty database on first boot, or you can run it explicitly:
```bash
npm run db:push
npm run db:seed
```
To reset and re-seed from scratch:
```bash
npm run db:seed -- --force
```

### 4. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.
Admin Dashboard: [http://localhost:3000/admin](http://localhost:3000/admin) (default seeded login: `mdfarhanshariarnirzon@gmail.com` / `Admin@12345`).

---

## Deploying to Vercel

1. **Database**: Create a free [Turso](https://turso.tech) LibSQL database (since Vercel serverless functions have an ephemeral filesystem) and copy your `DATABASE_URL` (`libsql://...`) and `DATABASE_AUTH_TOKEN`.
2. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio platform"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. **Import in Vercel**:
   - Import the repository in the Vercel dashboard.
   - Add Environment Variables: `DATABASE_URL`, `DATABASE_AUTH_TOKEN`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `GITHUB_USERNAME` (and optionally `GITHUB_TOKEN` and `BLOB_READ_WRITE_TOKEN` for Vercel Blob image uploads).
   - Deploy! The first request automatically creates tables and seeds initial data if the Turso database is empty.

---

## Useful Scripts

- `npm run dev` — Start local dev server
- `npm run build` — Production build
- `npm run start` — Start production server
- `npm run lint` — Run ESLint
- `npm run db:push` — Push Drizzle schema to database
- `npm run db:seed` — Seed initial portfolio & admin data
