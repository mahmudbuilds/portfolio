# Mahmud Tella (@mahmudbuilds) - Developer Portfolio

[![Live on Vercel](https://img.shields.io/badge/Live_Deployment-mahmudtella.vercel.app-000?style=for-the-badge&logo=vercel)](https://mahmudtella.vercel.app)
[![React 19](https://img.shields.io/badge/React-19.3-61dafb?style=for-the-badge&logo=react)](https://react.dev/)
[![Vite 8](https://img.shields.io/badge/Bundler-Vite_8-646cff?style=for-the-badge&logo=vite)](https://vite.dev/)

Personal engineering portfolio for **Mahmud Tella** ([@mahmudbuilds](https://github.com/mahmudbuilds)), Full-Stack Software Engineer.

- **Production URL:** [mahmudtella.vercel.app](https://mahmudtella.vercel.app)

---

## Architecture & Features

- Black and white, with one line that runs through the whole page and draws a working diagram for each project. Set in [Rethink Sans](https://fonts.google.com/specimen/Rethink+Sans).
- An astronaut sits on the line in the opening. Move the pointer across the line to pluck it, or press a key at the Vesper drawing.
- Light and dark themes, switched by pulling the cord in the header and remembered between visits.
- Resume viewer in the page (`src/page/Resume.tsx`) with print styles, plus the PDF at `public/Mahmud-Tella-Resume.pdf`.
- Skip link, semantic landmarks, keyboard-friendly dialog, and a finished still version for visitors who prefer reduced motion.
- The page is prerendered at build time (`scripts/prerender.mjs`). Its code lives in `src/page` and its text in `src/data`.

--- | --- | --- |
| `/1` | Black and white. One line runs through the whole page and draws a working diagram for each project. Pull the light cord to switch between the light and dark themes. | `src/variations/line` |
| `/2` | Pure black. One cloud of white particles takes a new shape for each project and parts around the pointer. | `src/variations/particles` |
| `/3` | Pure white. Screenshots follow the pointer in the opening, then a pinned stage rolls names and wipes screenshots as you scroll. | `src/variations/stage` |

---

## Featured Projects

1. **[Vesper](https://vesper--ai.vercel.app)** ([Source](https://github.com/mahmudbuilds/vesper)) - Keyboard-first React 19 workspace with 60 FPS GPU-composited spring animations and local-first state.
2. **[Resonance](https://tryresonance.vercel.app)** ([Source](https://github.com/mahmudbuilds/resonance)) - Real-time AI voice studio built on the Inworld TTS API. Turns text into speech, designs custom voices, and clones voices with server-enforced credit metering and automatic multi-key API failover.
3. **[Inventry](https://github.com/mahmudbuilds/inventry)** - Multi-warehouse inventory platform built with Next.js 16, Django REST Framework, and PostgreSQL row-level locking to prevent overselling under concurrent orders.
4. **[ResuMind](https://github.com/mahmudbuilds/ResuMind)** - 100% client-side ATS resume parser and keyword matcher with coordinate-aware multi-column PDF extraction and zero server PII storage.
5. **[Flow Batch Automator](https://github.com/mahmudbuilds/flow-batch-automator)** - Chrome Manifest V3 extension with closed Shadow DOM isolation, MAIN-world buffer interception, and direct-to-disk File System Access API streaming.

---

## Local Development

```bash
# Clone the repository
git clone https://github.com/mahmudbuilds/portfolio.git
cd portfolio

# Install dependencies
bun install

# Start development server
bun run dev

# Build for production
bun run build
```

---

## Contact

- **Email:** [mahxgithub@gmail.com](mailto:mahxgithub@gmail.com)
- **GitHub:** [@mahmudbuilds](https://github.com/mahmudbuilds)
- **X / Twitter:** [@mahmudbuilds](https://x.com/mahmudbuilds)

---

## License

Open-source under the [MIT License](LICENSE).
