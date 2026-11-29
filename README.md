# hkafle3.github.io

Personal site for Hardik Kafle. Live at https://hkafle3.github.io

Built with React, TypeScript and Vite. Layout and feel inspired by
[Sahil Kharel's portfolio](https://github.com/sahilkharel7/sahilkharel7.github.io) (MIT).

## Editing

- All the words on the site live in `src/data.ts`. Change them there.
- Project screenshots go in `public/images/`. Point a project at one with `image: "/images/name.webp"`.
- The resume is `public/resume.pdf`. Replace that file to update it.
- Search `src/data.ts` for `[ADD LINK]` to find spots still waiting on a link.

## Running locally

```bash
npm install
npm run dev
```

## Deploying

Every push to `main` builds the site and publishes it to GitHub Pages
through `.github/workflows/deploy.yml`. Nothing else to do.
