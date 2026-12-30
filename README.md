<div align="center">

# ðŸš€ 3D Portfolio

**A developer portfolio you can actually play with.** Follow a rocket through each section, watch other visitors' cursors fly by, and see who's online.

### [âœ¨ Live Demo â†’ nareshkhatri.dev](https://nareshkhatri.dev)

[![GitHub stars](https://img.shields.io/github/stars/Naresh-Khatri/3d-portfolio?style=flat&logo=github)](https://github.com/Naresh-Khatri/3d-portfolio/stargazers)
[![Forks](https://img.shields.io/github/forks/Naresh-Khatri/3d-portfolio?style=flat&logo=github)](https://github.com/Naresh-Khatri/3d-portfolio/network/members)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Next.js 16](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Naresh-Khatri/3d-portfolio)

<!-- swap for demo video: drag an .mp4 into the GitHub web editor, paste the user-attachments URL on its own line here -->
![Portfolio Preview](https://github.com/Naresh-Khatri/3d-portfolio/blob/main/public/assets/projects-screenshots/portfolio/landing.png?raw=true)

</div>

> **Free to use!** This portfolio is open source. If you use it, a credit/link back would be really appreciated ðŸ™

## âœ¨ Features

- **Rocket Scene** â€” A Three.js rocket that flies through the page sections as you scroll
- **Live Multiplayer** â€” See other visitors' cursors in realtime and who's online ([details](#-realtime-features-optional))
- **Buttery Animations** â€” GSAP + Framer Motion powered scroll, hover, and reveal animations
- **Space Theme** â€” Floating particles on a dark canvas for a cosmic vibe
- **Easter Eggs** â€” Open DevTools and follow the clues ðŸ±
- **Motion Preferences** â€” Respect `prefers-reduced-motion` with an explicit opt-back-in toggle
- **Responsive** â€” Works across all screen sizes
- **Contact Form** â€” Email delivery via Resend
- **Analytics** _(optional)_ â€” Umami analytics integration

## ðŸ› ï¸ Tech Stack

| Layer | Technologies |
|---|---|
| **Framework** | Next.js 16.2.2, React 19.2.4, TypeScript |
| **Styling** | Tailwind CSS, Shadcn UI-style components |
| **Animation** | GSAP, Framer Motion |
| **3D** | Three.js, React Three Fiber |
| **Email** | Resend |
| **Misc** | Lenis (smooth scroll), Zod |

---

## ðŸš€ Getting Started

### Prerequisites

- Node.js 20.9+ for Next.js 16; use a current LTS release with pnpm 11
- pnpm 11.20.0

### Installation

1. **Clone the repository:**

    ```bash
    git clone https://github.com/Naresh-Khatri/3d-portfolio.git
    cd 3d-portfolio
    ```

2. **Install dependencies:**

    ```bash
    pnpm install
    ```

3. **Set up environment variables:**

    Copy `.env.example` to `.env.local` and fill in the values:

    ```bash
    cp .env.example .env.local
    ```

    | Variable | Required | Description |
    |---|---|---|
    | `RESEND_API_KEY` | Yes | API key from [Resend](https://resend.com) for the contact form |
    | `NEXT_PUBLIC_WS_URL` | No | WebSocket server URL for realtime features (cursors, chat, presence) |
    | `UMAMI_DOMAIN` | No | Umami analytics script URL |
    | `UMAMI_SITE_ID` | No | Umami website ID |

4. **Run the development server:**

    ```bash
    pnpm dev
    ```

5. Open [http://localhost:3000](http://localhost:3000) and see the magic âœ¨

---

## Code checks

Run these before opening a pull request:

```bash
pnpm lint
pnpm typecheck
```

Next.js 16 no longer runs lint during builds. The ESLint CLI uses `eslint.config.mjs`. New React Compiler diagnostics for refs, immutability, effect state updates, and manual memoization report warnings while existing animation and realtime components are migrated. Hook ordering violations remain errors.

Blog frontmatter requires a title, summary, and `publishedAt` date in `YYYY-MM-DD` format. Optional fields are `image`, `author`, and a list of `tags`. Invalid frontmatter raises a content error; unknown blog slugs return a 404.

Files under `public/assets` can be replaced at the same URL and cache for one hour before revalidation. Next.js content-hashed static assets retain immutable caching.

---

## ðŸŽ¨ Make It Your Own

All personal info is centralized in [`src/data/config.ts`](src/data/config.ts). Edit this single file to rebrand the portfolio:

```ts
const config = {
  title: "Your Name | Your Title",
  description: {
    long: "Your long description for SEO...",
    short: "Your short description...",
  },
  keywords: ["your", "keywords"],
  author: "Your Name",
  email: "you@example.com",
  site: "https://yoursite.com",

  // GitHub stars button in the header
  githubUsername: "your-github-username",
  githubRepo: "your-repo-name",

  social: {
    twitter: "https://x.com/you",
    linkedin: "https://linkedin.com/in/you",
    instagram: "https://instagram.com/you",
    facebook: "https://facebook.com/you",
    github: "https://github.com/you",
  },
};
```

Other files you'll want to customize:

| File | What to change |
|---|---|
| `src/data/projects.tsx` | Your projects, screenshots, descriptions, and tech stacks |
| `src/data/constants.ts` | Skills list (name, label, color, icon) and work experience |
| `public/assets/` | Your images, OG image, and project screenshots |

---

## ðŸ”Œ Realtime Features (Optional)

The portfolio supports optional realtime features powered by a **separate backend API**:

- ðŸ–±ï¸ **Live cursors** â€” See other visitors' cursors in realtime
- ðŸ‘¥ **Online presence** â€” Shows who's currently on the site
- ðŸ’¬ **Chat** â€” Live chat between visitors

These features activate automatically when the `NEXT_PUBLIC_WS_URL` environment variable is set. Without it, the portfolio works perfectly fine as a static site â€” no realtime features, no backend dependency.

> [!NOTE]
> The backend API is **not open source**. This is intentional! Too many people have cloned the portfolio and claimed they built it from scratch. The realtime server stays private to keep the live experience unique and make it stand out.


---

## ðŸš€ Deployment

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Naresh-Khatri/3d-portfolio)

This site is deployed on **Vercel**. To deploy your own:

1. Push your code to a GitHub repository
2. Connect the repository to [Vercel](https://vercel.com)
3. Add your environment variables in the Vercel dashboard
4. Vercel handles the rest â€” automatic deployments on every push

---

## ðŸ¤ Contributing

If you'd like to contribute or suggest improvements, feel free to open an issue or submit a pull request. All contributions are welcome!

---

## ðŸ“„ License

This project is open source and available under the [MIT License](LICENSE).

If you use this portfolio, a credit or link back to the [original repo](https://github.com/Naresh-Khatri/3d-portfolio) would be much appreciated â¤ï¸

Note on analytics: a deployed copy reports its own hostname once per browser (nothing else â€” no visitor, page, or referrer data) so I can see where the template gets used.
