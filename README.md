# my-portfolio

My personal portfolio website, built with React and TypeScript.

> **Status: work in progress.** The project is set up and the navigation bar works, but the page content has not been written yet.

<!-- Add a screenshot or live demo link here when the site is deployed -->

## What is done so far

- Project setup with Vite, React 19 and TypeScript
- Tailwind CSS 4 for styling
- Routing with React Router (home page and a 404 page)
- Responsive navbar with a mobile menu
- An `@` shortcut for importing from `src/`

## Tech stack

| Part | What I use |
|---|---|
| Framework | [React](https://react.dev) 19 with TypeScript |
| Build tool | [Vite](https://vite.dev) 7 |
| Styling | [Tailwind CSS](https://tailwindcss.com) 4 |
| Routing | [React Router](https://reactrouter.com) 7 |
| Icons | [Lucide](https://lucide.dev) |

## Run it

You need [Node.js](https://nodejs.org) 20.19 or newer (Vite 7 requires it).

```bash
npm install
npm run dev
```

Open the address that Vite prints (usually <http://localhost:5173>).

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Check the code with ESLint |

## Project layout

```
src/
  pages/        Home and NotFound pages
  components/   Navbar
  App.tsx       routes
  main.tsx      entry point
```

## Next steps

- [ ] Write the Home page (intro, projects, skills, contact)
- [ ] Replace the placeholder logo and nav links in the navbar
- [ ] Deploy and add the live link here

## Learn more

- [Vite: deploying a static site](https://vite.dev/guide/static-deploy)
- [React Router documentation](https://reactrouter.com)
