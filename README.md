# LUVORA — Company Profile & Portfolio Site

Vue 3 + Vite + Tailwind CSS v4, with GSAP/ScrollTrigger, Lenis smooth scroll, and SplitType for the
hero's text-reveal animation.

## Getting started

```bash
npm install
npm run dev      # dev server
npm run build    # production build -> dist/
```

## What to edit first

- `src/data/site.js` — logo, email, Instagram, TikTok. `site.logo` is `null`; drop your logo asset
  into `src/assets/` (or `public/`), point `site.logo` at it, then swap the text wordmark in
  `Navbar.vue` / `Footer.vue` for an `<img>` tag.
- `src/data/services.js` — the three service categories and their offerings.
- `src/data/whyLuvora.js` — the six "Why LUVORA" reasons.
- `src/data/projects.js` — portfolio projects. Push a new object onto the array to add a project;
  it automatically appears in the Projects grid and gets a detail page at `/portfolio/:slug`.
  `image: null` currently renders a gold gradient placeholder — once you have real images, add an
  `image` path per project and swap the placeholder `<div>` for an `<img>` in `ProjectCard.vue` and
  `ProjectDetail.vue`.

## Structure

```
src/
  components/   Navbar, Hero, About, Services (+ServiceCard), WhyLuvora,
                Projects (+ProjectCard), CTASection, Contact, Footer,
                CustomCursor, ScrollThread
  composables/  useLenis, useInputType, useScrollReveal
  data/         site.js, services.js, whyLuvora.js, projects.js
  views/        Home.vue, ProjectDetail.vue
  router/       index.js
```

## Notes

- The contact form has no backend wired up. Submitting opens a pre-filled Gmail compose window
  (`gmailComposeUrl` in `data/site.js`) addressed to `site.email`. Swap this for a real endpoint
  whenever one is ready.
- The custom gold-ring cursor and the vertical scroll-progress line ("ScrollThread") only render on
  fine-pointer devices (mouse/trackpad) — they're hidden automatically on touch.
- `prefers-reduced-motion` is respected throughout: Lenis stops and the hero text reveal skips
  straight to its end state.
- All in-page nav links (`href="#section"`) are routed through Lenis for consistent smooth scroll,
  including the "Back to Projects" link on project detail pages.
