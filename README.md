# AHSAAN — Independent Software & Digital Studio

A responsive React / TypeScript / Vite site with a lazy-loaded Three.js hero and a data-driven project showcase.

## Run locally

```sh
npm install
npm run dev
npm run build
npm run typecheck
```

## Configure business information

Edit `src/config/site.ts` to add the official contact email and verified LinkedIn, Instagram and GitHub URLs. Empty social URLs are not rendered. With an email configured, the enquiry form prepares a `mailto:` draft; visitors must send it from their own email app. Without one, the site makes that limitation clear and offers copy-enquiry. There is no server-side form submission.

## Add projects

Edit `src/data/projects.ts` and add verified project records matching the `Project` interface. Put optimized screenshots in `public/projects/` and refer to them using paths like `/projects/project.webp`. Include descriptive alt text and add a URL only when a real project URL exists. With no projects, the site intentionally displays an empty state rather than invented client work. The populated showcase has an experimental WebGL cylinder and previous/next controls; it needs browser and accessibility testing with real project images before launch.

## Deployment notes

Build with `npm run build` and serve `dist/` as a static site. The Google Fonts stylesheet requires network access; system font fallbacks are provided. Check accessibility, browser compatibility, real-device performance and configured contact information before production deployment.
