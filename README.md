# Kalcite website

The independent public website for Kalcite. It is an Astro static site designed for GitHub Pages subpath deployment.

## Local development

```sh
npm ci
npm run dev
```

Use `SITE_BASE=/` when previewing a root deployment. The default production base is `/kalcite-website`.

## Quality checks

```sh
npm run format
npm run lint
npm run typecheck
npm test
npm run build
```

External destinations live in `src/config.ts`. Kally artwork is deliberately represented by visible placeholders only.

# License

The website source is licensed under [MIT](LICENSE). Kally visual assets have a
separate copyright and usage notice in
[`public/media/Kally/LICENSE.md`](public/media/Kally/LICENSE.md).
