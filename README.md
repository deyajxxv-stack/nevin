# Nevin Garceniego® — Creative Portfolio

An editorial-style responsive portfolio built with React and Vite. Vite provides the local development server and production bundler; the published site is static and does not require a Node.js server.

## Project structure
```text
index.html                 Vite document shell
src/
  main.jsx                 React entry point and stylesheet import
  App.jsx                  App layout
  style.css                Site styles
  components/
    SiteHeader.jsx         Responsive navigation
    Hero.jsx               Hero section
    sections/              Separate JSX files for each page section
```

## Run locally
```bash
npm ci
npm run dev
```

## Build
```bash
npm run build
```

## Deploy to GitHub Pages
1. Push the project to the `main` branch of a GitHub repository.
2. Open **Settings → Pages** and choose **GitHub Actions** as the source.
3. The included workflow builds and deploys the site automatically.

## Personalize
- Replace `hello@example.com` in `src/components/sections/ContactSection.jsx` with your email.
- Replace the illustrative project artwork with screenshots or images of your actual work.
- Edit the bio and project descriptions in `src/components/sections/`.
- Change the palette and typography in `src/style.css`.

The design is an original interpretation of a bold, editorial creative-portfolio direction, not a copy of another website.
