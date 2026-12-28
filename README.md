# Mahmud Tella (@mahmudbuilds) - Developer Portfolio

[![Live on Vercel](https://img.shields.io/badge/Live_Deployment-mahmudtella.vercel.app-000?style=for-the-badge&logo=vercel)](https://mahmudtella.vercel.app)
[![React 19](https://img.shields.io/badge/React-19.3-61dafb?style=for-the-badge&logo=react)](https://react.dev/)
[![Vite 8](https://img.shields.io/badge/Bundler-Vite_8-646cff?style=for-the-badge&logo=vite)](https://vite.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind%20CSS-v4-38bdf8?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)

Personal engineering portfolio for **Mahmud Tella** ([@mahmudbuilds](https://github.com/mahmudbuilds)), Full-Stack Software Engineer.

- **Production URL:** [mahmudtella.vercel.app](https://mahmudtella.vercel.app)

---

## Architecture & Features

- Designed around the Lagos danfo: bus yellow, black livery stripes, and the [Danfo](https://fonts.google.com/specimen/Danfo) typeface, with Hanken Grotesk for text.
- Illustrated hero whose sky follows the current time in Lagos. Visitors can change the time of day, stop the bus, or honk the horn.
- Each project gets a full-width band in its own colour, with a drawer covering the problem, the build, and the trade-off.
- Three small simulations show the engineering rules at work: a race for the last item in stock, a backup API key, and a file that never leaves the browser.
- Static PDF resume download (`public/Mahmud-Tella-Resume.pdf`) and an in-browser resume modal with Markdown copy and print formatting.
- Sticky navigation with active-section tracking, skip link, semantic landmarks, focus-trapped modal, and reduced-motion support.

### Redesign variations

Three alternative designs live next to the main page. Each has its own HTML entry, styles and script, and is hidden from search engines.

| Route | Design | Code |
| --- | --- | --- |
| `/1` | Black and white. One line runs through the whole page and draws a working diagram for each project. Pull the light cord to switch between the light and dark themes. | `src/variations/line` |
| `/2` | Flat colour. The site is a building with one project per floor, a lift that follows you down, and something to try in every room. | `src/variations/tower` |
| `/3` | Pink and wine. Project names fill the page width and stretch under the pointer. Screenshots are printed in the same two inks until you point at them. | `src/variations/elastic` |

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
