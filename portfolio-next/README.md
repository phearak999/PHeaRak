# PHeaRak - Portfolio (Next.js)

Chhuon Phearak's portfolio - a red-on-black, single-page site with a typing
hero - built with **Next.js (App Router) + TypeScript**. This is a faithful
port of the original static HTML/CSS/JS site: same design, colors, layout,
animations, content and links, now componentized with all editable content in
one typed file.

## Tech

- Next.js (App Router) + React + TypeScript
- Poppins via `next/font` (self-hosted, no runtime Google request)
- Icons via `react-icons` (Font Awesome 6 set)
- `next/image` for the photo, Metadata API for SEO/Open Graph
- Plain CSS (the original stylesheet) in `app/globals.css` - class names unchanged

## Project structure

```
portfolio-next/
├── app/
│   ├── layout.tsx           # <html>/<body>, Poppins font, SEO metadata
│   ├── page.tsx             # composes the section components
│   ├── globals.css          # the site styles (source of truth for the look)
│   └── api/contact/route.ts # OPTIONAL server-side email (Resend)
├── components/              # Navbar, Hero, About, Skills, Experience,
│   │                        # Projects, Education, Certifications, Contact,
│   │                        # Footer, BackToTop, Typing, Reveal, SocialLinks, Icon
├── data/
│   └── content.ts           # <-- EDIT EVERYTHING HERE (text, roles, links)
├── public/
│   ├── profile.jpg          # your photo (placeholder)
│   ├── CV_Chhuon_Phearak.pdf# your CV (placeholder)
│   └── favicon.ico
├── .env.local.example       # copy to .env.local if you use Resend
└── next.config.mjs
```

## Run it locally

```bash
npm install      # first time only
npm run dev
```

Open <http://localhost:3000>. Edit any file and it hot-reloads.

Production build / preview:

```bash
npm run build
npm run start    # serves the production build on http://localhost:3000
```

---

## 1. Edit your content (`data/content.ts`)

Almost everything lives in **`data/content.ts`** - name, headline, the typing
roles, intro, social links, about, skills, experience, projects, education,
certifications, contact details and footer. Change the text there and every
component updates. Icons are referenced by short string keys (e.g. `"youtube"`);
the key -> icon mapping is in `components/Icon.tsx`.

- Re-theme the accent colour: edit `--accent` at the top of `app/globals.css`.
- Change the typing speed: constants at the top of `components/Typing.tsx`.

> Placeholders to update: the **GitHub** and **TikTok** social entries in
> `data/content.ts` still point at `YOUR_USERNAME` (marked with `// TODO`).
> Replace them or delete those entries.

## 2. Replace the assets (`public/`)

- Replace `public/profile.jpg` with your photo (keep the same file name). A
  square-ish image looks best in the circular frame.
- Replace `public/CV_Chhuon_Phearak.pdf` with your real CV (same file name).
- `public/favicon.ico` is the browser-tab icon.

## 3. Contact form: Formspree (default) or Resend (server-side)

**Default - Formspree (no backend):**
1. Create a form at <https://formspree.io> and copy its endpoint,
   e.g. `https://formspree.io/f/abcdwxyz`.
2. In `data/content.ts`, set `contact.formspreeAction` to that URL
   (replace `YOUR_FORM_ID`).

Until you set it, the form falls back to opening a pre-filled email to
`jessnophearak@gmail.com`, so it still works.

**Optional - server-side email with Resend:**
1. `cp .env.local.example .env.local` and set `RESEND_API_KEY`,
   `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL` (get a key at <https://resend.com>).
2. In `data/content.ts`, set `contact.formspreeAction` to `'/api/contact'`.
   The form's submit works against the route handler in
   `app/api/contact/route.ts` unchanged.

---

## 4. Deploy free on Vercel (recommended)

Vercel is made by the Next.js team and needs zero configuration.

1. Push this project to a GitHub repository.
2. Go to <https://vercel.com>, sign in with GitHub, click **Add New -> Project**
   and import the repo.
   - If this app is in a subfolder (e.g. `portfolio-next/`), set the Vercel
     **Root Directory** to that folder during import.
3. Framework preset is detected as **Next.js**. Click **Deploy**.
4. You get a live URL like `https://your-project.vercel.app`. Every push
   redeploys automatically.
5. If you use Resend, add `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` and
   `CONTACT_TO_EMAIL` under **Project Settings -> Environment Variables**, then
   redeploy.
6. Custom domain later: **Project Settings -> Domains**.

## 5. Deploy on Netlify

Netlify runs Next.js via its official adapter (installed automatically).

1. Push the project to GitHub.
2. On <https://app.netlify.com>: **Add new site -> Import an existing project**,
   pick the repo.
   - Base directory: the app folder (e.g. `portfolio-next`) if it is in a
     subfolder.
   - Build command: `next build`  ·  Publish directory: `.next`
     (Netlify usually auto-detects these for Next.js).
3. Click **Deploy**. You get a `*.netlify.app` URL.
4. Add any Resend environment variables under **Site settings -> Environment
   variables** if you use the server-side form.

> Note: because this app has a Route Handler (`/api/contact`), deploy it as a
> Next.js app (Vercel or Netlify), not as a purely static export.

---

## Quick checklist before sharing

- [ ] Edited `data/content.ts`
- [ ] Replaced `public/profile.jpg` and `public/CV_Chhuon_Phearak.pdf`
- [ ] Set the GitHub + TikTok URLs (or removed them)
- [ ] Set the Formspree id (or configured Resend)
- [ ] `npm run build` completes with no errors
- [ ] Checked it on a phone width and a desktop width
