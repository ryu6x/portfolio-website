# Ripul Deka (`ryu</>`) — Developer Portfolio

Personal portfolio website for **Ripul Deka** (**Ryu** / `ryu</>`), an AI & Machine Learning student (pursuing BCA in Artificial Intelligence & Machine Learning) and software developer from **Assam, India**.

> *“I don’t just write code. I build ideas into reality.”*

---

## About

I enjoy building intelligent applications, exploring AI technologies, and developing modern web experiences. My interests span **Artificial Intelligence**, **Full-Stack Development**, **Automation**, and **Robotics**. From developing AI-powered desktop assistants to exploring intelligent robotics, I believe in learning by building.

---

## Features

- **Interactive 3D Hero Scene** — WebGL character and lighting powered by Three.js and React Three Fiber
- **Smooth Motion & Scroll** — Choreographed animations with GSAP ScrollTrigger and Lenis smooth scrolling
- **Project Showcase** — Featured works and dedicated `/myworks` gallery
- **Interactive `/play` Arena** — Built-in chess engine (`chess.js` + WASM engine) and portfolio AI chat assistant
- **Responsive Design** — Tailored layouts for desktop and mobile viewports

---

## Tech Stack

- **Frontend:** React, TypeScript, Vite, React Router
- **3D & Animation:** Three.js, `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`, GSAP, Lenis
- **Serverless / Edge Chat API:** Vercel (`api/chat.js`) & Cloudflare Workers / Pages (`functions/api/chat.js`, `worker/index.js`)

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/ryu6x/portfolio-website.git
cd portfolio-website
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run locally

```bash
npm run dev
```

### 4. Build for production

```bash
npm run build
```

---

## Deployment (Vercel or Cloudflare)

This repository supports deployment on either Vercel or Cloudflare without code changes:

| | Vercel | Cloudflare |
|---|---|---|
| Build command | `npm run build` | `npm run build` |
| Output directory | `dist` | `dist` |
| Deploy command | – | `npx wrangler deploy` (Workers, uses `wrangler.jsonc`) |
| Chat API (`/api/chat`) | `api/chat.js` | `functions/api/chat.js` (via `worker/index.js` on Workers) |
| Headers / caching | `vercel.json` | `public/_headers` |
| SPA routing | `vercel.json` rewrites | `wrangler.jsonc` (`not_found_handling`) |
| Env variable | `GROQ_API_KEY` | `GROQ_API_KEY` (add as a **Secret** under Settings → Variables and Secrets) |

---

## Contact

- **Email:** ripuldeka814@gmail.com
- **GitHub:** [github.com/ryu6x](https://github.com/ryu6x)
- **LinkedIn:** [linkedin.com/in/Ripul-Deka](https://www.linkedin.com/in/Ripul-Deka)
- **X (Twitter):** [x.com/ryucodess](https://x.com/ryucodess)
- **Instagram:** [instagram.com/ryu.x6](https://www.instagram.com/ryu.x6)
- **Facebook:** [facebook.com](https://www.facebook.com/share/1AG2UJuTtV/?mibextid=wwXIfr)
- **Location:** Assam, India

---

## License

Available under the **MIT License**. See [LICENSE](LICENSE).
