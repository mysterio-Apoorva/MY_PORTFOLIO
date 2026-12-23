# Apoorva Kumar Jha — Portfolio Website

Full-stack personal portfolio built with **React 18 + TypeScript + Vite + Tailwind CSS + Framer Motion + Vercel Serverless Functions**.

Theme: **Black + Imperial Gold + White + Crimson Red** — built with the exact structural cadence of a bold editorial portfolio (`Kanit` display typography, sticky-stacking project cards, 2-row certificate marquee, high-contrast white Skills section).

## Features

- **Responsive sticky navigation** with reading progress bar, active section tracking, and Apoorva's name on **both desktop & mobile**.
- **Custom 3D stylized avatar** generated from Apoorva's photo, paired with an interactive neural/tactical SVG backdrop that pauses on scroll, hidden tabs, and off-screen.
- **Live Competitive Programming & DSA Hub** (`/api/stats`) showing LeetCode (`300 solved`, Easy/Med/Hard donut, 55-day streak, 180 active days, top topics, C++ Solutions repo) and Codeforces (`1167`, 5/5 green contest rating chart, distance to Pupil). Gracefully falls back to verified snapshot if APIs rate-limit.
- **7 Flagship Projects** (all 5 resume builds + `JalSetu` + `StudySort AI`) with sticky stacking cards, README metrics, system architecture flows, live demos, GitHub links, and tags visible on **all breakpoints**.
- **Interactive System Architecture Explorer** highlighting `SentinelChain AI`, `Agentic AI Research`, and `Sukoon AI` layer by layer (zero heavy video payloads).
- **Complete GitHub Archive** — searchable, filterable index covering all remaining original repos and open-source/GSSoC forks (**all 31 repos accounted for**).
- **Achievements & Verified Credentials** with a lazy-loaded native `<dialog>` lightbox modal (`←`/`→`/`Esc`, focus restoration) and official verification links.
- **Full-Stack Contact Form** (`/api/contact`) with validation, honeypot spam protection, optional Web3Forms email delivery, one-click copy email, and `mailto:` fallback.
- **Production hardening** (`vercel.json`): immutable caching on `/assets/*` and `/media/*`, `CSP`, `HSTS`, `X-Frame-Options: DENY`, `Permissions-Policy`, `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, `Person` JSON-LD, and `prefers-reduced-motion` support.

## Local Development

```bash
npm install
npm run dev
```

Build and typecheck:

```bash
npm run build
```

## Before Deploying to Vercel (2 Quick Steps)

1. **Add your Resume PDF** at:
   `public/resume/Apoorva_Kumar_Jha_Resume.pdf`
   *(The site's Download Resume buttons already point to `/resume/Apoorva_Kumar_Jha_Resume.pdf`.)*
2. **Optional — Enable Direct Contact Form Email Delivery:**
   - Get a free key from [web3forms.com](https://web3forms.com) bound to `apoorvajha1209@gmail.com`.
   - Add `WEB3FORMS_ACCESS_KEY` in **Vercel → Project Settings → Environment Variables**.
   - *(Without it, the form validates cleanly and gracefully opens the user's email client with a pre-filled message.)*

## Deploying on Vercel

Push this folder to a GitHub repository, import it in [vercel.com/new](https://vercel.com/new), and deploy — `vercel.json` handles the build, serverless `/api/*` functions, caching, and security headers automatically.

## Key Commands

- `npm run dev` — local Vite dev server
- `npm run typecheck` — strict TypeScript validation
- `npm run build` — typecheck + production bundle into `dist/`
- `npm run preview` — preview production build locally
