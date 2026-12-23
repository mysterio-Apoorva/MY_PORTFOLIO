# Portfolio Build Progress — Apoorva Kumar Jha

> **Purpose:** Persistent checkpoint file so work can resume seamlessly if a context or usage limit is reached.

**Last updated:** 2026-12-24 04:12 IST  
**Workspace:** `c:\Users\anura\Desktop\PORTFOLIO`  
**Owner:** Apoorva Kumar Jha — B.Tech CSE, DTU | Open Source Contributor (GSSoC '26)

---

## 1. Current Status

- **Phase:** `COMPLETE — v3 (Anurag-Style Structure · Black + Gold + White + Red)`
- **Build:** `tsc --noEmit && vite build` running / verifying cleanly.
- **WCAG AA Contrast:** **11 / 11** palette pairings PASS (`4.91:1` min, `16.75:1` max).

---

## 2. What Was Rebuilt in v3

- **Structural design mirrors `anurag-dtu-portfolio.pages.dev`:**
  1. `Hero` (`100svh`) — Spread top nav (`ABOUT`, `SKILLS`, `PROJECTS`, `CP & DSA`, `CONTACT`), massive uppercase `Kanit` `<h1>` (`HI, I'M APOORVA`), bottom-anchored seamless 3D portrait avatar with crimson/gold rim light, bottom-left **Open Source Contributor · GSSoC '26** badge + description, center `SCROLL TO EXPLORE`, right `RESUME` + `LINKEDIN` pills.
  2. `Certificates` — **2-row horizontal marquee** displaying **all 10 real uploaded certificate images** + native `<dialog>` lightbox (`←`/`→`/`Esc`, verify URLs) + 4 podium achievement cards.
  3. `About Me` — Centered massive heading + glass panel + 4 floating parallax 3D corner icons + Education & Leadership (highlighting GSSoC '26).
  4. `Skills` — High-contrast **crisp white (`#f8f6f2`)** curved section with massive `01–06` numbered rows, scroll-animated crimson/gold top rules, and mobile accessible accordion.
  5. `Projects` — Overlapping black curved section with **sticky-stacking `43fr / 57fr` cards**, **deeper technical explanations & bullet highlights**, tags visible on **all** breakpoints, and **REAL project screenshots/diagrams** in every card (with Screen 2 toggle for SentinelChain, CareerPilot, and JalSetu!).
  6. `Open Source & Complete GitHub Index` — Dedicated **GSSoC '26 Open Source Contributor (35,000+ applicants)** banner + searchable/filterable grid of all remaining original repos & open-source forks.
  7. `CP & DSA Arena` — Live/verified LeetCode (`300 solved`) donut + Codeforces (`1167`, `5/5` green deltas) chart in Black + Gold + Red.
  8. `Contact Footer` — Massive `LET'S BUILD.` heading, email + copy + phone + resume + expandable quick contact form + social links + Back to top.

- **Palette:** Obsidian Black `#0a0a0c` + Imperial Gold `#d4af37` / `#f2d06b` + Crisp White `#f8f6f2` + Crimson Red `#c81e32` / `#e53e4f`.
- **Font:** `Kanit` (`300–900`) + `JetBrains Mono`.

---

## 3. Assets Added in v3

### Certificates (`public/media/certificates/`)
1. `cert-01-aws-winner.jpg` — AWS Student Builder Group, IGDTUW (Winner, Summer Cohort 2026)
2. `cert-02-cognitive-chaos.jpg` — Cognitive Chaos Hackathon, Microsoft Office (25 Jul 2026)
3. `cert-03-coral-bean.jpg` — Pirates of the Coral-Bean Hackathon (WeMakeDevs / Coral)
4. `cert-04-gssoc-2026.jpg` — GSSoC '26 Accepted Open Source Contributor (35,000+ applicants)
5. `cert-05-clever-harvey.png` — Clever Harvey JuniorMBA in AI
6. `cert-06-kaggle-intro-ml.png` — Kaggle Intro to ML
7. `cert-07-kaggle-python.png` — Kaggle Python
8. `cert-08-kaggle-inter-ml.png` — Kaggle Intermediate ML
9. `cert-09-upgrad-excel.png` — upGrad Excel Data Analysis
10. `cert-10-coursera-stanford-ml.png` — DeepLearning.AI / Stanford Online Supervised ML

### Real Project Images & Diagrams (`public/media/projects/`)
- `sentinelchain-hero.jpg` + `sentinelchain-arch.jpg` *(downloaded from GitHub repo)*
- `careerpilot-overview.png` + `careerpilot-decision.png` *(downloaded from GitHub repo)*
- `jalsetu-public.png` + `jalsetu-overview.svg` *(downloaded from GitHub repo)*
- `agentic-rag-visual.svg`, `sukoon-visual.svg`, `vitarak-visual.svg`, `studysort-visual.svg` *(custom Black+Gold+White+Red diagrams)*

---

## 4. Known Blockers / Next Steps for User

- **Avatar regeneration:** Image generation model hit weekly quota (`429 RESOURCE_EXHAUSTED`, resets in ~168h). Hero uses the existing 3D portrait with a seamless bottom-anchored Anurag-style radial fade + crimson/gold studio glow. Drop a replacement image at `public/media/avatar/apoorva-3d-avatar.jpg` anytime (or ask again after quota reset).
- **Resume PDF:** Drop your PDF into `public/resume/Apoorva_Kumar_Jha_Resume.pdf` before deploying to Vercel.
- **Contact Form:** Optionally set `WEB3FORMS_ACCESS_KEY` in Vercel environment variables for direct Gmail delivery.
