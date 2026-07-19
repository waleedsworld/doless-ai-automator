# DoLessWork — The Browser That Works For You 🤖

<p align="center">
  <a href="https://doless.work/"><img alt="Live site" src="https://img.shields.io/badge/live-doless.work-dc2626?style=flat-square&logo=cloudflare&logoColor=white"></a>
  <img alt="Vite" src="https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite&logoColor=white">
  <img alt="React" src="https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black">
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white">
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind-3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white">
  <img alt="Tests" src="https://img.shields.io/badge/tests-17%20passing-16a34a?style=flat-square&logo=vitest&logoColor=white">
  <img alt="License" src="https://img.shields.io/badge/license-personal%20%26%20educational-lightgrey?style=flat-square">
</p>

<p align="center">
  <img alt="DoLessWork product demo" src="docs/media/demo.gif" width="820">
</p>

<p align="center">
  <em>Work smarter, not harder — from landing hero to ROI math to the agent console, in one take.</em>
</p>

> **DoLessWork** is the marketing site and product front-end for an agentic, multi-agent AI
> browser that automates the boring parts of the web — searching, analyzing, filling forms,
> and executing tasks — so you can go do literally anything else. Fewer tabs. Less busywork.
> More done. Hence the name.

Built with **Vite + React + TypeScript**, styled with **Tailwind CSS** and **shadcn/ui**,
fully responsive, animated where it counts, and fast enough that you'll do a double-take.
It ships live at **[doless.work](https://doless.work/)**.

---

## 🚀 What's new in this release

This round turned a pretty landing page into an interactive product. The headliners:

| New | What it does |
|-----|--------------|
| 🪄 **Smart Task Automation Generator** | Describe a repetitive task in plain English on **`/automation-tool`** and get a structured, runnable workflow back — trigger, steps, and outcome. Ships with one-click presets (*Newsletter*, *Invoices*, *Onboarding*) so you can watch it think in two clicks. |
| 📈 **Interactive ROI Calculator** | The new **`/savings-calculator`** page lets teams drag sliders for tasks, time, headcount and hourly cost, then watches dollars, hours, workdays and "full-time roles freed" **count up in real time** next to a live savings chart. |
| ⚡ **Route-level code splitting** | The landing route no longer drags every page's JavaScript along for the ride — secondary pages (and heavy deps like the charting lib) load on demand behind an accessible loading state. First paint got a lot lighter. |
| ♿ **Accessibility pass** | Skip-to-content link, labelled landmarks, `aria-*` on the mobile menu and hero, focus-visible states, and `motion-reduce` fallbacks for every animation. |
| 🎨 **UI polish** | Ambient hero glow + dot-grid backdrop, gradient headline, scroll-reveal sections, and hover-lift feature cards — motion that respects `prefers-reduced-motion`. |
| 🧪 **A test suite** | 17 Vitest + Testing-Library unit/component tests, a Playwright smoke spec, and a GitHub Actions CI pipeline that builds and tests every push. |
| 🧬 **A/B hero variants** | A lightweight variant hook serves an alternate hero (`?v=b`) for conversion experiments — see [`docs/AB-VARIANTS.md`](docs/AB-VARIANTS.md). |
| 📱 **PWA + SEO** | Web manifest, maskable icons, `sitemap.xml`, `robots.txt`, and rich social meta tags. |

---

## 📸 Screenshots

<p align="center">
  <img alt="Landing hero" src="docs/media/home-desktop.png" width="800">
</p>

<table>
  <tr>
    <td width="50%"><img alt="Smart Task Automation Generator" src="docs/media/automation-tool-desktop.png"></td>
    <td width="50%"><img alt="Interactive ROI Calculator" src="docs/media/savings-calculator-desktop.png"></td>
  </tr>
  <tr>
    <td align="center"><sub>🪄 Smart Task Automation Generator</sub></td>
    <td align="center"><sub>📈 Interactive ROI Calculator</sub></td>
  </tr>
  <tr>
    <td width="50%"><img alt="Agent browser console" src="docs/media/browser-desktop.png"></td>
    <td width="50%" align="center"><img alt="Mobile landing" src="docs/media/home-mobile.png" width="240"></td>
  </tr>
  <tr>
    <td align="center"><sub>🖥️ Agent browser console</sub></td>
    <td align="center"><sub>📱 Responsive on mobile</sub></td>
  </tr>
</table>

---

## ✨ Full feature list

- **Hero + value proposition** — high-contrast landing hero with an ambient glow, gradient headline, and a punchy one-breath pitch.
- **Smart Task Automation Generator** — natural-language → structured workflow, with preset examples.
- **Interactive ROI Calculator** — real-time count-up metrics and a live savings chart driven by sliders.
- **Agent browser console** — a two-column chat + workspace layout that previews the multi-agent experience.
- **Feature grid** — Web Automation, Multi-Agent System, Natural Commands, Enterprise Ready, Secure & Compliant, Research Copilot, Smart Memory, System Control, and Content Generation.
- **"Why DoLessWork", Testimonials & Beta Testing** — the case, the social proof, and the sign-up hook.
- **Gesture Control demo** — an interactive hands-free control concept panel.
- **Multi-page routing** — `/about`, `/automation-tool`, `/browser`, `/savings-calculator`, `/gesture-control` via React Router, code-split.
- **Mobile navigation** — a real hamburger menu with proper ARIA wiring.
- **Design system** — HSL design tokens, soft shadows, and a tidy red-on-white minimal aesthetic in `src/index.css` and `tailwind.config.ts`.

---

## 🧰 Tech Stack

| Layer       | Tooling                                                        |
|-------------|----------------------------------------------------------------|
| Build       | Vite 5                                                         |
| Framework   | React 18 + TypeScript 5                                        |
| Styling     | Tailwind CSS 3 + shadcn/ui (Radix primitives)                 |
| Routing     | React Router 6 (lazy, code-split routes)                       |
| Data/forms  | TanStack Query · React Hook Form + Zod                         |
| Charts      | Recharts                                                       |
| Icons       | lucide-react                                                   |
| Testing     | Vitest · Testing Library · Playwright                          |
| CI          | GitHub Actions                                                 |
| Hosting     | Cloudflare Pages → [doless.work](https://doless.work/)         |

---

## 🏁 Getting started (beginner-friendly)

You need **Node.js 18+** and npm. That's the whole shopping list.

```bash
# 1. Clone it
git clone https://github.com/waleedsworld/doless-ai-automator.git
cd doless-ai-automator

# 2. Install the dependencies (grab a coffee, it's quick)
npm install

# 3. Fire up the dev server
npm run dev
# → open http://localhost:8080/
```

That's it — hot-reload is on, so edit a file and watch the browser catch up.

### Handy scripts

| Command | What it does |
|---------|--------------|
| `npm run dev` | Start the Vite dev server on `:8080` |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the built site locally |
| `npm test` | Run the Vitest unit/component suite |
| `npm run test:e2e` | Run the Playwright smoke tests |
| `npm run lint` | Lint the codebase |

---

## 🧬 A/B hero variants

DoLessWork ships two landing heroes and a tiny `useVariant` hook to pick between them —
handy for conversion experiments. Append `?v=b` to the URL to force the alternate hero, or
let the hook assign one. Full details live in **[`docs/AB-VARIANTS.md`](docs/AB-VARIANTS.md)**.

```
https://doless.work/?v=a   # control hero
https://doless.work/?v=b   # variant hero
```

---

## 📁 Project structure

```
src/
├── components/        # HeroSection, FeaturesSection, Navigation, AutomationGenerator, …
│   └── ui/            # shadcn/ui primitives
├── hooks/             # useVariant, use-count-up, useGestureControl, use-mobile
├── lib/               # workflowGenerator (the automation brain), utils
├── pages/             # Index, AutomationTool, SavingsCalculator, Browser, About, …
├── test/              # Vitest setup + render helpers
└── App.tsx            # lazy, code-split routes
docs/
├── media/             # demo gif + screenshots
└── AB-VARIANTS.md     # A/B experiment notes
```

---

## 🚢 Deployment

The production site auto-deploys to **Cloudflare Pages** at
[doless.work](https://doless.work/) on every push to the source repo's production branch.
Build command: `npm install && npm run build` · Output directory: `dist/`. An SPA
`_redirects` rule keeps deep links (like `/savings-calculator`) from 404-ing on refresh.

---

## 📄 License

Personal & educational use. This is a genuine product front-end for DoLessWork — please
don't ship it as your own. But do poke around, learn from it, and, well… do less work. 🎈
