# aaronthegalaxy.github.io

Source of my personal website, live at https://aaronthegalaxy.github.io. It is a single page with my projects, skills, education and contact details, built with Astro and Tailwind CSS and deployed to GitHub Pages.

## Run it locally

You need Node.js 22.22 or newer.

```bash
npm install
npm run dev
```

The site then runs at http://localhost:4321.

## Editing content

All text lives in `src/data/`:

- `site.ts`: name, pitch, about text, links, education, languages, skills and certifications
- `projects.ts`: project cards and team projects

The CV and photo are `public/cv.pdf` and `public/photo.jpg`.

## Build and deploy

`npm run build` type checks the code and writes the static site to `dist/`. Every push to `main` builds and deploys the site through GitHub Actions.
