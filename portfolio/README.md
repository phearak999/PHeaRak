# Chhuon Phearak - Portfolio

Personal portfolio site for Chhuon Phearak, Electrical & MEP Engineer (Phnom Penh, Cambodia).
Red-on-black design, built with Next.js App Router and plain CSS.

## Tech stack

| Piece | What it is |
| --- | --- |
| Framework | Next.js 16 (App Router) + TypeScript |
| Styling | Plain CSS in `app/globals.css` - no Tailwind, no CSS-in-JS |
| Font | Poppins, self-hosted through `next/font/google` |
| Icons | `react-icons` (Font Awesome 6 set) |
| Animations | AOS, initialised in `components/AOSInit.tsx` |
| Images | `next/image` |

## Getting started

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:3000

```bash
npm run build
```

`npm start` serves the production build.

## Project structure

```
app/
  layout.tsx          fonts, SEO metadata, AOS init
  page.tsx            assembles every section in order
  globals.css         the whole stylesheet
  icon.svg            favicon (Next.js file convention)
  api/contact/route.ts  optional server-side email endpoint
components/           one component per section
data/content.ts       ALL text and links live here
public/
  profile.jpg         your photo
  CV_Chhuon_Phearak.pdf  your CV
  favicon.ico         legacy favicon
```

---

## Editing the site

### 1. All text and links: `data/content.ts`

Every heading, paragraph, skill percentage, job bullet, certification and URL is in
this one typed file. The components only read from it, so you never need to touch
JSX to change wording.

Useful entries:

- `site` - page title, description, logo split ("PHea" + "Rak"), CV path, photo path
- `hero.roles` - the typewriter list. Add or remove strings and the loop adjusts
- `navLinks` - nav items. The `id` must match a section `id` in the page
- `socialLinks` - every social profile
- `skills.items` - name + percent for each bar
- `services`, `experience`, `projects`, `education`, `contact`, `footer`

Anything marked `// TODO` needs your real value.

### 2. Replace your photo

`public/profile.jpg` is your real headshot - an 800x800 top-anchored crop of the
original 4x6 portrait, so it frames correctly inside the circular frame.

To swap it later, overwrite the same file.

- Square works best (it is displayed as a circle). Around 800x800 is plenty.
- If you supply a tall portrait instead, crop it to a square first, or the circle
  will centre-crop and cut the top of the head.
- Keep the filename, or change `site.photo` in `data/content.ts` if you rename it.
- A different format is fine (`.png`, `.webp`) as long as `site.photo` matches.

### 3. Replace your CV

`public/CV_Chhuon_Phearak.pdf` is your real CV. To update it, overwrite that file
keeping the filename. To use a different name, update `site.cv` in
`data/content.ts`. Both "Download CV" buttons (hero and About) point at that one
value.

The site copy is written to match the CV, so if you revise the CV, check
`data/content.ts` still agrees with it.

### 4. Connect the contact form (Formspree)

The form posts to Formspree, which needs no server.

1. Create a free form at https://formspree.io and copy its endpoint - it looks like
   `https://formspree.io/f/abcdwxyz`.
2. In `data/content.ts`, set `contact.formspreeEndpoint` to that URL.

Until you do, the form validates normally but shows a message telling visitors to
email you instead, so it never silently drops a message. The
`mailto:jessnophearak@gmail.com` fallback under the button always works.

### 5. Or send mail from the server instead (Resend)

`app/api/contact/route.ts` is a ready-to-use Route Handler, with the Resend calls
commented out so the project builds without the extra dependency.

1. `npm install resend`
2. `cp .env.local.example .env.local` and fill in `RESEND_API_KEY` and
   `CONTACT_TO_EMAIL`.
3. Uncomment the two blocks marked `RESEND` in `app/api/contact/route.ts`.
4. In `components/ContactForm.tsx`, change the `fetch` target from
   `contact.formspreeEndpoint` to `"/api/contact"`.

`RESEND_API_KEY` is read on the server only. Do not prefix it with `NEXT_PUBLIC_`,
and remember to add both variables in your host's dashboard when you deploy.

### 6. Fill in the GitHub and TikTok placeholders

In `data/content.ts`, replace `YOUR_USERNAME` in these two entries:

```ts
{ id: "github", label: "GitHub", href: "https://github.com/YOUR_USERNAME" },
{ id: "tiktok", label: "TikTok", href: "https://www.tiktok.com/@YOUR_USERNAME" },
```

If you would rather not show them yet, just delete those two objects - the icon
rows in the hero, contact and footer are generated from the same array.

### 7. Favicon

`app/icon.svg` is what browsers actually use (Next.js picks it up automatically).
`public/favicon.ico` is there for older clients. Replace either or both.

---

## Deploying

### Vercel (recommended for Next.js)

1. Push the repo to GitHub.
2. Go to https://vercel.com/new and import it.
3. Vercel detects Next.js - leave the build settings alone and deploy.
4. If you use the Resend route, add `RESEND_API_KEY` and `CONTACT_TO_EMAIL` under
   Settings > Environment Variables, then redeploy.

The free Hobby plan covers a personal portfolio.

Afterwards, set `site.url` in `data/content.ts` to your real domain so the Open
Graph tags and `metadataBase` point at the right place.

### Netlify

1. Push to GitHub, then https://app.netlify.com > Add new site > Import an existing
   project.
2. Build command `npm run build`, publish directory `.next`.
3. Netlify installs the Next.js runtime automatically. If a build ever fails to
   detect it, add the official plugin:

```bash
npm install -D @netlify/plugin-nextjs
```

   and a `netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

4. Add the same environment variables under Site settings > Environment variables
   if you use the Resend route.

### A note on GitHub Pages

GitHub Pages only serves static files, so the `/api/contact` route would not run
there. The rest of the site is static and would work via `output: "export"`, but
Vercel or Netlify is simpler and also free.

---

## Notes on the code

- **The stylesheet is deliberately split.** Everything above the
  "Continuation of the stylesheet" banner in `app/globals.css` is the original
  template CSS, kept byte-for-byte. Everything below it was written to match.
- **Do not change `overflow-x: hidden` on `body` to `clip`.** When one axis is
  `clip`, the other computes to `clip` too, and the page stops scrolling
  vertically. There is a comment in the file saying so.
- **`next/font` and the `@import`.** The template's `*` rule hard-codes
  `font-family: 'Poppins'`, which would shadow the self-hosted font. A later `*`
  rule puts `var(--font-poppins)` first so `next/font` does the work; the Google
  Fonts `@import` is left in place as a harmless fallback.
- **`a.btn-link` is the anchor version of the pill button.** A `<button>` cannot
  be nested inside an `<a>`, so links that navigate or download use this class and
  share the button styling.
- **Client components** are only `Navbar`, `Typewriter`, `SkillBars`,
  `ContactForm`, `BackToTop` and `AOSInit`. Every section component renders on the
  server.
