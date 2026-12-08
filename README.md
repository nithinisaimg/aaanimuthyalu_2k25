# MEMORIES

> An archive of moments worth keeping.

A warm beige and red editorial Google Drive album archive built with React, TypeScript, Vite, Tailwind CSS, and Lucide Icons. Clicking any album card opens its original Google Drive folder directly in a new browser tab.

## Features

- **Beige & Red Editorial Aesthetic**: Warm paper palette (`#E9DDC8`, `#F3EBDD`, `#F5EBDD`), muted beige hairline borders (`#CBBDA8`), charcoal descriptions (`#292522`), and bold `Impact` / `Anton` uppercase display typography in deep red (`#A32020`, hover `#791717`).
- **Curated Collection Grid**: Responsive layout (4 columns on desktop, 2–3 on tablet, 1–2 on mobile) with coordinated editorial plate covers.
- **Simultaneous Search & Category Filters**: Search (`SEARCH YOUR MEMORIES...`) and filter by `ALL`, `TRIPS & VISITS`, `COLLEGE & ACTIVITIES`, `CELEBRATIONS`, or `OTHER MEMORIES` with live matching counts.
- **Direct Redirects**: Cards open the exact 13 Google Drive folder URLs in a new tab via `window.open(url, "_blank", "noopener,noreferrer")`.
- **Accessible & Restrained Motion**: Smooth section scrolling, subtle hover lift, filter fade-ins, underline link animations, and `prefers-reduced-motion` support.

## Project Structure

```text
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
├── .gitignore
├── README.md
└── src
    ├── main.tsx
    ├── App.tsx
    ├── index.css
    ├── vite-env.d.ts
    ├── data
    │   └── albums.ts
    └── components
        ├── AlbumArtwork.tsx
        ├── AlbumCard.tsx
        ├── AlbumGrid.tsx
        ├── CategoryFilters.tsx
        ├── Footer.tsx
        ├── HeroSection.tsx
        ├── Navbar.tsx
        └── SearchBar.tsx
```

## Installation & Local Development

```bash
npm install
npm run dev
```

Build and preview the production bundle locally:

```bash
npm run build
npm run preview
```

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the project in [Vercel](https://vercel.com/new) — Vercel automatically detects **Vite**:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Click **Deploy** (no environment variables or backend setup required).
