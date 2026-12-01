# Portfolio

Minimal React portfolio (Vite) for GitHub Pages.

## Edit content (no React needed)
- `src/data/site.js`      name, intro, links
- `src/data/projects.js`  the Work page
- `src/data/ideas.js`     notes on the Brainstorm board

## Run locally
    npm install
    npm run dev

## Deploy
1. Create a repo named `yourusername.github.io` and push this project to `main`.
2. In the repo: Settings -> Pages -> Source: **GitHub Actions**.
3. Every push to `main` rebuilds and publishes the site.

## Make changes
- Styles: `src/styles.css` (colors are variables at the top)
- Pages: `src/pages/`; add a route in `src/App.jsx`
