# APURVE.DEV Portfolio

Source code for [`apurve.xyz`](https://apurve.xyz) — the personal portfolio and open-source contributions log for **Apurve Karanwal**.

## Pages

- **`index.html`** — Main portfolio featuring:
  - Retro pixel/CRT hero section with live IST system status clock & session uptime
  - **PrepFlow ([prepflow.xyz](https://prepflow.xyz))** dedicated startup spotlight (evolved from `PrepAI`)
  - **LFX Mentorship (2026 Term 3 · CNCF Kmesh)** shortlisted proposal spotlight & verification proof
  - Curated featured builds (`DRISHTI-MRPL`, `waketheFUp`, `mdfmt`, `PNGProtect`)
  - Academic coursework & embedded systems prototypes
  - Hela Labs Regional Ambassador role, recognition, education, and Medium article
  - Accessible resume download confirmation modal (`resume.pdf`)
- **`contributions.html`** — Verified log of **22 merged upstream pull requests** with category filters and a one-click Copy Link button across:
  - `kgateway-dev/kgateway` & `kgateway-dev/kgateway.dev` (11)
  - `json-schema-org` (7)
  - `apple` (2)
  - `Project-HAMi/website` (1)
  - `FOSS-Community/progress-tracker` (1)

## Structure

```text
.
├── CNAME                    # Custom domain (apurve.xyz)
├── index.html               # Home portfolio page
├── contributions.html       # Filterable merged PRs log
├── styles.css               # Theme, layout, animations, responsive rules, reduced-motion
├── script.js                # Shared UI, canvas, clock, modal, copy link & PR filtering
├── wa.webp                  # Optimized profile avatar (384×384 WebP)
├── wa.png                   # Fallback avatar & Open Graph social preview image
├── resume.pdf               # Downloadable resume
├── lfx-kmesh-proposal.pdf   # LFX Mentorship proposal PDF
├── lfx-kmesh-shortlist.png  # LFX Mentorship shortlist email proof
├── robots.txt               # Search engine crawler rules
└── sitemap.xml              # Sitemap for apurve.xyz
```

## Running Locally

This is a static site with no build step required. Serve the repository root with any local static server, for example:

```bash
python -m http.server 5500
```

Then open `http://localhost:5500` in your browser.
