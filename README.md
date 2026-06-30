# Diana Ramirez — Portfolio & Zavi Site Builder

A cinematic, editorial portfolio for a Senior Marketing Manager, paired with **Zavi** — a built-in, no-code content manager and website builder so the whole site can be edited without touching code.

- **Live site:** the portfolio at `/`
- **Admin / builder:** `/zavi`

---

## Highlights

**Portfolio (`/`)**
- Full-screen video-background hero with a campaign switcher and live clock
- Page-wide, cursor-reactive WebGL light rays (OGL)
- Animated intro loader (shown once per session)
- Editorial "work" gallery with hover-to-play reels
- Campaign-film grid with a YouTube lightbox
- Cursor-scrubbed contact section (a character that tracks the cursor)
- Smooth, spring-based motion throughout (Framer Motion)

**Zavi admin (`/zavi`)**
- Email/password login with multi-user support and password reset
- A friendly **content manager** that edits every section of the live site
- A **media library** with image/video upload and a picker on every media field
- **Page manager** to add, edit, reorder, and delete custom pages
- A **block-based visual builder** plus one-click **HTML/ZIP export**

---

## Tech stack

| Area | Choice |
|------|--------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| WebGL | OGL (light rays) |
| Auth | `jose` (JWT) + `bcryptjs` |
| Export | `jszip` |

Fonts: **Figtree** (UI/body) and **Cormorant Garamond** (display) via Google Fonts.

---

## Project structure

```
.
├── content/
│   └── data.json            # Single source of truth for all live-site content
├── data/
│   ├── users.json           # Admin users (bcrypt-hashed passwords)
│   └── sites/               # Saved builder projects
├── public/
│   └── assets/              # Web-optimized images, videos, posters
├── src/
│   ├── app/
│   │   ├── page.tsx         # The portfolio (reads content/data.json)
│   │   ├── [slug]/          # Custom pages created in the admin
│   │   ├── zavi/            # Admin: login, dashboard, site manager, users, editor
│   │   └── api/zavi/        # Auth, content, media, upload, users, export
│   ├── components/
│   │   ├── diana/           # Portfolio sections (Hero, About, Work, Films, Contact, …)
│   │   └── zavi/            # Admin UI (site manager, editors, media picker, builder)
│   └── lib/
│       ├── content.ts       # Content schema + read/write helpers
│       └── zavi*.ts         # Auth, users, sites, export helpers
├── next.config.mjs
├── tailwind.config.ts
└── .vercelignore
```

---

## Getting started (local)

```bash
# 1. Install dependencies
npm install

# 2. Create your environment file
cp .env.local.example .env.local
#    then edit .env.local (see "Environment variables" below)

# 3. Run the dev server
npm run dev
```

- Portfolio: <http://localhost:3000>
- Admin: <http://localhost:3000/zavi>

> In development, content edits made in `/zavi` are saved to `content/data.json` and appear on the next page refresh.

### Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Run the production build |
| `npm run lint` | Lint the project |

---

## Environment variables

| Variable | Required | Purpose |
|----------|----------|---------|
| `ZAVI_JWT_SECRET` | Yes | Secret used to sign admin session tokens. Use a long random string. |
| `ADMIN_PASSWORD` | Optional | Reserved password value used by legacy routes. |

Locally these live in `.env.local`. On Vercel, set them in **Project → Settings → Environment Variables**.

Default admin login (change after first use): `admin@zavi.build` / `zavi2026`.

---

## Editing the site (no code)

See **[docs/USER-GUIDE.md](docs/USER-GUIDE.md)** for a step-by-step, non-technical guide to:
- logging in and changing your password,
- editing text, colors, and SEO,
- swapping photos and videos via the media library,
- adding, reordering, and deleting pages,
- and publishing changes.

---

## Deployment (Vercel)

The project is configured to deploy on Vercel.

1. Push the repository to GitHub.
2. Import it at <https://vercel.com/new> (Next.js is auto-detected).
3. Add the environment variables above.
4. Deploy. Connect the GitHub repo in **Project → Settings → Git** for automatic deploys on every push.

Notes baked into the project:
- `next.config.mjs` includes `outputFileTracingIncludes` so the `content/` and `data/` JSON files are bundled into the serverless functions (otherwise the site can't read its content at runtime).
- `.vercelignore` keeps `node_modules`/`.next` out of the upload.

### Content persistence on serverless hosts

On serverless platforms (Vercel, Netlify) the filesystem is read-only at runtime, so **edits made in `/zavi` on the live site are not saved permanently**. The site displays content correctly; to change it, either:

1. **Edit locally** in `/zavi`, then commit and push — the host rebuilds with the new content, **or**
2. Wire up a persistent store (e.g. Vercel Blob) and point the content read/write helpers in `src/lib/content.ts` at it.

---

## License

Private project. All rights reserved.
