# Portfolio

React + Vite + Tailwind CSS (v4) portfolio for GitHub Pages.

## Edit content (no React needed)
- `src/data/site.js`      name, intro, links
- `src/data/projects.js`  the Work page
- `src/data/ideas.js`     the Brainstorm word cloud (text, size 1-5, optional detail)

## Change the look
- Colors and fonts: the `@theme` block at the top of `src/styles.css`
- Cloud motion: the `drift` keyframes in `src/styles.css`
- Layout and spacing: Tailwind classes inside `src/pages/*.jsx`

## Run locally (Node 18+; `nvm use` picks 20)
    npm install
    npm run dev

## Deploy
Push to `main`. In Settings -> Pages, set Source to **GitHub Actions**.
