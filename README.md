# DoLessWork — The Browser That Works For You 🤖

> *Work smarter, not harder.* DoLessWork is the marketing site and product front-end for an
> agentic, multi-agent AI browser that automates the boring parts of the web — searching,
> analyzing, filling forms, and executing tasks — so you can go do literally anything else.

A fast, minimal, single-page-app style landing experience built with **Vite + React +
TypeScript**, styled with **Tailwind CSS** and **shadcn/ui**. It is fully responsive
(yes, it behaves on your phone now), animated where it counts, and refreshingly quick to
load. Less clutter, more done. Hence the name.

---

## ✨ Features

- **Hero + value proposition** — a clean, high-contrast landing hero that gets the pitch across in one breath.
- **Feature grid** — Web Automation, Multi-Agent System, Natural Commands, Enterprise Ready, Secure & Compliant, Research Copilot, Smart Memory, System Control, and Content Generation.
- **"Why DoLessWork" section** — the case for handing your browser tabs a brain.
- **Testimonials + Beta Testing** — social proof and a public-beta sign-up hook.
- **Multi-page routing** — dedicated `/about`, `/automation-tool`, `/browser`, and `/gesture-control` pages via React Router.
- **Gesture Control demo** — an interactive panel showing off hands-free control concepts.
- **Mobile navigation** — a proper hamburger menu so the nav actually works on small screens.
- **Design system** — HSL design tokens, soft shadows, and a tidy red-on-white minimal aesthetic living in `src/index.css` and `tailwind.config.ts`.

---

## 🧰 Tech Stack

| Layer      | Tooling                                    |
|------------|--------------------------------------------|
| Build      | Vite 5                                      |
| Language   | TypeScript 5                                |
| UI         | React 18, shadcn/ui (Radix primitives)      |
| Styling    | Tailwind CSS 3, tailwindcss-animate         |
| Routing    | React Router 6                              |
| Data/Forms | TanStack Query, React Hook Form, Zod        |
| Icons      | lucide-react                                |

---

## 🚀 Getting Started (beginner-friendly, copy-paste ready)

### 1. Prerequisites

You only need **Node.js** (which ships with **npm**). Version **18 or newer** is recommended.

- Don't have Node? Grab it from [nodejs.org](https://nodejs.org/) or, better, use
  [nvm](https://github.com/nvm-sh/nvm#installing-and-updating):
  ```sh
  nvm install 20
  nvm use 20
  ```
- Check it worked:
  ```sh
  node -v   # should print v18.x or higher
  npm -v
  ```

### 2. Clone and install

```sh
# Clone the repository
git clone https://github.com/waleedsworld/doless-ai-automator.git

# Step into the project
cd doless-ai-automator

# Install dependencies
npm install
```

### 3. Run the dev server

```sh
npm run dev
```

Vite will print a local URL (default **http://localhost:8080**). Open it in your browser and
you're off. The server hot-reloads as you edit — no manual refresh required.

### 4. Build for production

```sh
npm run build     # outputs an optimized static site to dist/
npm run preview   # serves the built site locally to sanity-check it
```

The contents of `dist/` are plain static files — deploy them to any static host
(Cloudflare Pages, Netlify, Vercel, GitHub Pages, an S3 bucket, your fridge...).

---

## 📁 Project Structure

```
doless-ai-automator/
├── public/              # favicons, logo, static assets
├── src/
│   ├── components/      # HeroSection, FeaturesSection, Navigation, Footer, ...
│   │   └── ui/          # shadcn/ui primitives
│   ├── hooks/           # use-mobile, useGestureControl, use-toast
│   ├── pages/           # Index, About, AutomationTool, Browser, GestureControl, NotFound
│   ├── lib/             # utilities
│   ├── App.tsx          # router + providers
│   └── main.tsx         # entry point
├── index.html
├── tailwind.config.ts
└── vite.config.ts
```

---

## 🖼️ Screenshots

![DoLessWork landing hero](docs/media/home-desktop.png)

![DoLessWork features section](docs/media/features-desktop.png)

![DoLessWork on mobile](docs/media/home-mobile.png)

---

## 🌐 Live demo

Live demo — deploying soon.

---

## 📜 License

Released for personal and educational use. All product names and branding are part of the
DoLessWork concept. Do more by doing less. 🛋️
