# Resume

A personal resume site built with [Next.js](https://nextjs.org) and styled with [Tailwind CSS](https://tailwindcss.com), ready to deploy on [Vercel](https://vercel.com).

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Customize your resume

Edit `src/data/resume.ts` to update your name, experience, skills, education, and contact links. The page updates automatically in dev mode.

## Deploy to Vercel

1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the `Resume` repository.
3. Vercel auto-detects Next.js — click **Deploy**.

No extra configuration is required. Every push to `main` will trigger a new deployment.

### Optional: deploy from the CLI

```bash
npm i -g vercel
vercel
```

## Project structure

- `src/data/resume.ts` — resume content (edit this first)
- `src/components/` — page sections
- `src/app/page.tsx` — main page layout
