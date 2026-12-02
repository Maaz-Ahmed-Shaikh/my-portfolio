# MS/INFRA — Maaz Ahmed Shaikh Portfolio

Cloud & DevOps engineer portfolio: stack, projects, interactive CI/CD pipeline demo, journey, and contact.

**Live site:** [https://maaz-ahmed-shaikh.github.io/my-portfolio/](https://maaz-ahmed-shaikh.github.io/my-portfolio/)

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (default `http://127.0.0.1:3847`).

```bash
npm run build
npm run preview
```

## GitHub Pages

This repo deploys automatically on every push to `main` via [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml).

1. Repo **Settings → Pages → Build and deployment → Source** must be **GitHub Actions** (already configured).
2. After a green **Deploy GitHub Pages** workflow run, the site is at the URL above.
3. Production builds set `GITHUB_PAGES=true` so Vite uses the `/my-portfolio/` base path.

## Notes

- Resume download looks for `/Maaz_Ahmed_Shaikh_Resume.pdf` in `public/`.
- Contact form posts to `/api/contact` in local `npm run dev`; on static hosts it falls back to email.
