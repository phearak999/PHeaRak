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

- `site` - page title, description, logo split ("PHea" + "Rak"), photo path
- `hero.roles` - the typewriter list. Add or remove strings and the loop adjusts
- `navLinks` - nav items. The `id` must match a section `id` in the page
- `socialLinks` - the icon row. Labels only, no URLs - see "Private social icons"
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

### 3. The CV is not published

There is deliberately no CV file in `public/`. Both buttons that used to download
it (hero and About) are now "Request CV" buttons that scroll to the contact form,
so no PDF path appears in the markup or the JS bundle.

The site copy is written to match the CV, so if you revise the CV, check
`data/content.ts` still agrees with it.

If you ever want to publish it again, drop the PDF in `public/`, add a `cv` entry
back to `site` in `data/content.ts`, and swap `RequestCvButton` back to an
`<a href={site.cv} download>` in `components/Hero.tsx` and `components/About.tsx`.

### 4. Connect the contact form (Resend email)

The form POSTs to `app/api/contact/route.ts`, which sends you an email with
[Resend](https://resend.com) (free tier, works on Vercel). Server-side it
validates the input, blocks bots with a honeypot and light per-IP rate limiting,
escapes everything into the email, and renders any URLs the visitor typed as
plain, non-clickable text.

Delivery goes **to `jessnophearak@gmail.com`** with the visitor's address set as
**reply-to**, so you just hit Reply. To change the recipient, set
`CONTACT_TO_EMAIL` (below) or edit the default in `app/api/contact/route.ts`.

**Get a key**

1. Sign up at https://resend.com (free), then Account -> API Keys -> Create.
2. Copy the key (starts with `re_`).

**Choose a sender (the From address)**

- **Easiest / testing:** leave `CONTACT_FROM_EMAIL` as `onboarding@resend.dev`.
  It works immediately, but mail may land in spam and only sends reliably to your
  own Resend account email.
- **Recommended:** in Resend, Domains -> Add Domain -> verify `chhuonphearak.com`
  (add the DNS records they show). Then set
  `CONTACT_FROM_EMAIL="PHeaRak Website <website@chhuonphearak.com>"`. A verified
  domain greatly improves deliverability and keeps messages out of spam.

**Set the environment variables**

Locally: `cp .env.local.example .env.local` and fill in:

```
RESEND_API_KEY=re_xxxxxxxx
CONTACT_TO_EMAIL=jessnophearak@gmail.com
CONTACT_FROM_EMAIL=PHeaRak Website <onboarding@resend.dev>
```

On Vercel: Project -> Settings -> Environment Variables, add the same three, then
**redeploy** (env vars only apply to new deployments). `RESEND_API_KEY` is read on
the server only - never prefix it with `NEXT_PUBLIC_`.

Until `RESEND_API_KEY` is set, the form validates normally, then shows an error
and keeps the "Prefer email? Write to jessnophearak@gmail.com" fallback visible,
so a message is never silently lost.

### 5. Visitor counter

An eye icon with a view count sits in the header (desktop) and footer. The number
is **BASELINE + REAL**:

- **Baseline** (`lib/viewCounterBaseline.ts`) is a seeded, time-based number that
  auto-grows and never goes down - the same for every visitor at any moment. Two
  knobs at the top of that file: `LAUNCH_DATE` (when it starts from zero) and
  `YEARLY_TOTAL` (how much it grows over the first 365 days, default 3690 ~=
  10/day). It ticks up at uneven times and each week's shape differs.
- **Real** interactions add on top: +1 on the first visit of a browser session,
  then +1 for every 3 qualifying clicks - a running tally in sessionStorage adds
  1 only when it crosses a multiple of 3 (clicks 1 and 2 add nothing, click 3
  adds +1, and so on). A qualifying click is any primary nav link or the Hire me
  / Request CV button; repeat clicks count toward the tally, and the remainder
  survives reloads within the session. Capped at 10 earned additions per session.
  Change the ratio via `CLICKS_PER_ADD` in `components/ViewTracker.tsx`.

**Shared mode (recommended) - Vercel KV / Upstash Redis**

To make the real count global across all visitors:

1. In the Vercel dashboard: Storage -> Create Database -> KV (Upstash Redis), free
   tier, and connect it to this project.
2. Vercel adds `KV_REST_API_URL` and `KV_REST_API_TOKEN` to the project env vars
   automatically. **Redeploy** so they take effect. (For local testing, copy the
   same two values into `.env.local`.)

The API routes are `app/api/views/route.ts` (`GET` reads the total, `POST`
increments it).

**Fallback mode (no setup)**

If those env vars are absent, the widget runs in **local mode**: real additions
are stored per-browser in `localStorage` (this browser only, not global). The
baseline still works everywhere. Nothing crashes either way, and the widget tells
itself which mode it is in from the API response.

### 6. Private social icons

The icons in the hero, contact and footer are `<button>` elements, not links. They
carry no `href`, no `title` and no URL of any kind, so nothing linkable ships in
the HTML or the JS bundle. Clicking one smooth-scrolls to the contact form and
briefly highlights it.

`socialLinks` in `data/content.ts` therefore holds labels only. To add or remove an
icon, edit that array and the matching entry in the `icons` map in
`components/SocialLinks.tsx`. All three rows are generated from the same array.

The shared click behaviour lives in `lib/scrollToContact.ts`.

### 7. Swapping the Spline 3D scenes

The hero has two ambient 3D scenes behind the text - a brain on the left and a
robot on the right - built with the official `@splinetool/react-spline` package.
They are orchestrated in `components/HeroScenes.tsx`, and the two scene URLs are
constants at the top of that file:

```ts
const ROBOT_SCENE =
  "https://prod.spline.design/m-03XS3JZ5MtY201/scene.splinecode";
const BRAIN_SCENE =
  "https://prod.spline.design/IIS535-bBgh5p3Ag/scene.splinecode";
```

To use a different scene:

1. In Spline, choose Export > Code > react-spline and copy the scene URL - it
   ends in `.splinecode`.
2. Paste it over `ROBOT_SCENE` or `BRAIN_SCENE`. That is the only change needed.

Position, size and opacity are CSS, under `.hero-3d-left` / `.hero-3d-right` in
`app/globals.css`.

The scenes are deliberately defensive, because two WebGL canvases must never
cost you a visitor:

- both are skipped entirely below 1100px viewport width, under
  `prefers-reduced-motion: reduce`, or when WebGL is unavailable - on tablet and
  mobile the hero is clean centred text
- they load one at a time (robot first, then the brain), only once the hero is
  near the viewport and after the page is interactive
- each hides itself silently if it has not loaded within 8 seconds
- they are `aria-hidden`, `pointer-events: none`, and sit behind the hero
  content, so they never affect layout, screen readers or clicking

**Watermark:** the free Spline runtime bakes a "Built with Spline" badge into the
canvas as a WebGL pass (not a DOM node), so it cannot be removed with CSS. The
`.hero-3d::after` rule masks that bottom-right corner with the page's own black.
A watermark-free scene requires a paid Spline plan.

**Console note:** `lib/silenceSplineNoise.ts` drops one benign `Missing property`
log the runtime emits for a scene with a broken sound/interaction event. It is a
dev-only message and the scene still works; the real fix is to repair that event
in the Spline editor. Nothing else is silenced.

To remove the 3D entirely, delete the `<HeroScenes />` line from
`components/Hero.tsx`. The glow behind the hero is separate (`.hero-glow` and
`.hero-blur-streak`, both pure CSS).

### 8. Favicon

`app/icon.svg` is what browsers actually use (Next.js picks it up automatically).
`public/favicon.ico` is there for older clients. Replace either or both.

---

## Deploying

### Vercel (recommended for Next.js)

1. Push the repo to GitHub.
2. Go to https://vercel.com/new and import it.
3. Vercel detects Next.js - leave the build settings alone and deploy.
4. Add environment variables under Settings > Environment Variables, then
   redeploy: `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` for the
   contact form (section 4), and - if you want a shared view count - the
   `KV_REST_API_URL` / `KV_REST_API_TOKEN` that the KV store adds (section 5).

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
