# Shipping Box

A small React + TypeScript + Vite app that calculates shipping costs for boxes and stores them in localStorage.

## Quick start — open and run locally

1. Clone the repository and open the project folder:
   - git clone <your-repo-url>
   - cd shipping-box

2. Install dependencies:
   - npm install

3. Start the dev server:
   - npm run dev

4. Open the app in your browser:
   - Visit http://localhost:5173 (Vite default)

## Build & preview

- Build for production:
  - npm run build
- Preview the production build locally:
  - npm run preview
  - Open the shown URL (default http://127.0.0.1:4173)

## Files of interest

- App entry: [`index.html`](index.html) — loads the app.
- React bootstrap: [`src/main.tsx`](src/main.tsx) — imports the app and [`src/index.css`](src/index.css).
- App root component: [`App`](src/App.tsx).
- Components:
  - [`BoxForm`](src/components/BoxForm.tsx)
  - [`BoxTable`](src/components/BoxTable.tsx)
  - [`Navbar`](src/components/Navbar.tsx)
- Types/constants: [`src/types.ts`](src/types.ts)
- Vite config: [`vite.config.ts`](vite.config.ts)
- Tailwind / PostCSS:
  - [`tailwind.config.js`](tailwind.config.js)
  - [`postcss.config.js`](postcss.config.js)
- Project metadata / scripts: [`package.json`](package.json)

## Notes for submission

- Ensure you include the repository URL or the zipped project.
- Verify `npm install` followed by `npm run dev` starts without errors.
- If using Tailwind, confirm `src/index.css` contains the Tailwind directives (already present) and `postcss.config.js` / `tailwind.config.js` are included.
- Consider running `npm run build` to confirm the production build completes successfully before submitting.

## Troubleshooting

- If CSS (Tailwind) doesn't apply: confirm `src/index.css` is imported by [`src/main.tsx`](src/main.tsx) and `postcss.config.js` exists (it does).
- Check the terminal where `npm run dev` runs for build/PostCSS errors.
- Use browser DevTools Network to confirm the compiled CSS is loaded.
