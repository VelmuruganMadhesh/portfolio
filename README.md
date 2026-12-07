# Velmurugan Madhesh: Portfolio

React + TypeScript + Vite + Tailwind CSS + Framer Motion + Lucide.

## Run locally
```bash
npm install
cp .env.example .env     # optional
npm run dev              # http://localhost:5173
npm run build            # type-check + production build
```

## Customize
- All content lives in `src/data/portfolio.ts`. Empty strings (`""`) for LinkedIn, GitHub, repo and demo links render as disabled placeholders. Add real URLs only when you have them.
- Replace the placeholder email `your.email@example.com`.
- **Resume:** put your PDF at `public/resume.pdf` (or set `VITE_RESUME_PATH`). Until then the Resume section shows a notice.
- **Contact form:** it only sends when `VITE_FORM_ENDPOINT` is set (e.g. a Formspree form URL). Otherwise it validates and tells the visitor it isn't connected.
- Add project screenshots by replacing the placeholder block in `src/components/Projects.tsx` with an `<img>` (store images in `src/assets`).

## Deploy: GitHub + Vercel
1. `git init && git add . && git commit -m "Initial portfolio"`
2. Create an empty repository on GitHub, then `git remote add origin <your-repo-url> && git push -u origin main`.
3. On vercel.com choose **Add New → Project**, import the repository. Vite is auto-detected (build `npm run build`, output `dist`).
4. Under **Settings → Environment Variables** add `VITE_RESUME_PATH` and `VITE_FORM_ENDPOINT` if used, then deploy.
5. **Custom domain:** Project **Settings → Domains → Add**, enter your domain, then set the DNS records Vercel shows (A record for the apex domain, CNAME for `www`). HTTPS is issued automatically.
6. Every push to `main` redeploys automatically.
