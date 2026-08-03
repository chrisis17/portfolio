# AGENTS.md

Single-page portfolio (React 19 + Vite + Tailwind CSS v3) deployed to GitHub Pages.

## Commands

- `npm run dev` — local dev server
- `npm run build` — production build into `dist/`
- `npm run preview` — preview the production build locally
- `npm run deploy` — builds then pushes `dist/` to the `gh-pages` branch (live site: `https://chrisis17.github.io/portfolio/`)
- `npx eslint .` — lint (there is **no** `lint` script in `package.json`; there are **no tests**)

## Deploy gotchas

- `vite.config.js` sets `base: '/portfolio/'`. This must match the GitHub Pages repo path — never change it or all asset URLs break.
- `dist/` is gitignored; only `npm run deploy` (gh-pages) publishes it.
- The repo has a single commit and no CI — deploy is manual.

## Conventions

- All UI copy is in **Spanish**; section ids are Spanish anchors (`#inicio`, `#sobre-mi`, `#experiencia`, `#habilidades`, `#proyectos`, `#contacto`). `Navbar.jsx` hardcodes this link list and `App.jsx` mounts each section in order — adding a section requires updating both plus `index.html` metadata.
- Styling is Tailwind v3 (`tailwind.config.js` extends theme colors/fonts/animations). Use theme tokens (`bg-bg-primary`, `accent-violet`, `text-secondary`) or arbitrary values (`text-[#8892b0]`) as done in the codebase.
- Reusable UI classes live as `@layer utilities` in `src/index.css` (`gradient-text`, `gradient-bg`, `glass`, `glass-card`, `glow-violet`, `glow-cyan`, `section-padding`, `container-custom`, `tag`). Reuse these instead of inlining new patterns.
- Components use `framer-motion` for entrance animations and `react-icons` for icons; follow the existing per-component motion `initial`/`animate`/`transition` pattern.
- JSX only (no TypeScript). ESLint is flat config (`eslint.config.js`); it enforces `no-unused-vars` with `varsIgnorePattern: '^[A-Z_]'` and react-hooks/react-refresh rules.
