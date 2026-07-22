# PHeaRak - Portfolio Website

A fast, fully responsive one-page portfolio for **Chhuon Phearak (PHeaRak) - Electrical & MEP Engineer**, in a bold **red-on-black** theme.

Built with plain **HTML5, modern CSS3 and vanilla JavaScript** - no frameworks and no build step, so you can host it for free on GitHub Pages or Netlify.

## Features

- Mobile-first, responsive layout (phone / tablet / desktop)
- Fixed navbar that collapses into a slide-in hamburger menu under 995px
- Animated hero typewriter that types and deletes your roles on a loop
- Smooth scrolling, active-link highlighting, and subtle scroll-reveal animations
- Circular social buttons and pill buttons with accent glow on hover
- Accessible, semantic markup (landmarks, alt text, aria-labels, keyboard-navigable menu)
- Contact form (Formspree) with JavaScript validation and a `mailto:` fallback
- One CSS variable (`--accent`) re-themes the whole site in a single edit

## Folder structure

```
portfolio/
├── index.html                 # All page content (edit text here)
├── css/
│   └── style.css              # All styling + theme variables
├── js/
│   └── main.js                # Menu, theme, scroll effects, form
├── assets/
│   ├── profile.jpg            # PLACEHOLDER - your photo
│   ├── CV_Chhuon_Phearak.pdf  # PLACEHOLDER - your CV
│   └── favicon.png            # Browser tab icon
└── README.md
```

---

## 1. Preview it locally

You only need a browser. Two easy options:

**Option A - just open the file**
Double-click `index.html`. (The contact form and fonts still work; this is fine for a quick look.)

**Option B - run a tiny local server (recommended)**
From inside the `portfolio/` folder:

```bash
# Python 3 (already on most machines)
python3 -m http.server 8000
```

Then open <http://localhost:8000> in your browser.

Other equivalents if you prefer:

```bash
npx serve .        # Node.js
php -S localhost:8000   # PHP
```

Press `Ctrl + C` to stop the server.

> Tip: open your browser's developer tools (F12), toggle the device toolbar, and check a few widths (e.g. 375px phone, 768px tablet, 1280px desktop). The console should show no errors.

---

## 2. Replace the placeholders (do this before publishing)

Everything you need to change is marked in the code with `<< EDIT >>` comments.

### a) Your photo
- Replace `assets/profile.jpg` with your real photo.
- Keep the **same file name** (`profile.jpg`) and it will just work.
- A portrait photo around **800 x 1000 px** (4:5) looks best. If you use a different name, update the `<img src="...">` in the HERO section of `index.html`.

### b) Your CV
- Replace `assets/CV_Chhuon_Phearak.pdf` with your real CV (keep the same file name), **or**
- Change the link in `index.html` - search for `Download CV` and update the `href`.

### c) Social links
In `index.html` the following are already set to your real profiles:
LinkedIn, Facebook, Telegram, WhatsApp, Instagram, X, Reddit, email.

Only one is a **placeholder** - GitHub. Search for `YOUR_USERNAME` and either:
- replace it with `https://github.com/your-username`, or
- delete that `<li>...</li>` if you don't use GitHub.

### d) Contact form (Formspree)
The form uses [Formspree](https://formspree.io) (free tier available).

1. Create a free account at <https://formspree.io>.
2. Create a new form and copy its endpoint - it looks like `https://formspree.io/f/abcdwxyz`.
3. In `index.html`, find `action="https://formspree.io/f/YOUR_FORM_ID"` and replace `YOUR_FORM_ID` with your real ID (e.g. `abcdwxyz`).

Until you do this, the form automatically falls back to opening the visitor's email app addressed to `jessnophearak@gmail.com`, so it still works.

### e) Re-theming (optional)
Open `css/style.css`. Everything is controlled by variables at the top (`:root`).
- Change the accent colour in one place: edit `--accent` (default `#b74b4b`). The logo, highlights, nav underline, borders, buttons, icon outlines and glow all update together.
- Surfaces and text are variables too (`--bg`, `--surface`, `--text`), so you can adjust the black/grey balance easily.
- To change the roles that type in the hero, edit the `ROLES` array near the top of `js/main.js`.

---

## 3. Deploy free on GitHub Pages

This repo already ships a workflow (`.github/workflows/deploy-pages.yml`) that
publishes the `portfolio/` folder for you, so you do not have to move or
duplicate any files.

### Recommended - automatic (GitHub Actions)
1. Push this repository to GitHub (if it is not already there).
2. In the repository go to **Settings -> Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Merge to (or push to) your default branch - the workflow runs and, when it
   finishes, your live URL appears under **Settings -> Pages** and in the
   Actions run summary, like `https://YOUR_USERNAME.github.io/YOUR_REPO/`.
   - You can also trigger it manually: **Actions** tab -> *Deploy portfolio to
     GitHub Pages* -> **Run workflow**.
   - If your default branch is not `main`/`master`, add its name to the
     `branches:` list at the top of the workflow file.

### Alternative - manual (deploy from a branch)
If you prefer not to use Actions, put the site files at the repository **root**
(so `index.html` is at the top level), then **Settings -> Pages -> Build and
deployment -> Source: Deploy from a branch**, choose your branch and the
`/ (root)` folder, and **Save**. With a "deploy from a branch" setup, Pages
serves the repo root, so `index.html` must live there rather than inside
`portfolio/`.

### Custom domain (optional, later)
In **Settings -> Pages -> Custom domain**, enter your domain and follow the DNS instructions. Add a `CNAME` record at your domain registrar pointing to `YOUR_USERNAME.github.io`.

---

## 4. Deploy on Netlify (drag and drop)

Even simpler, no git required:

1. Go to <https://app.netlify.com> and sign up (free).
2. Open the **Sites** tab.
3. Drag your **`portfolio` folder** onto the drop zone that says *"Drag and drop your site output folder here"*.
4. Netlify uploads it and gives you a live URL instantly, like `https://random-name.netlify.app`.
5. To rename it: **Site settings -> Change site name**.
6. To add a custom domain later: **Domain settings -> Add a domain**.

To update the site afterwards, just drag the folder in again (or connect the GitHub repo for automatic deploys).

> Formspree note: Formspree submissions work on a real hosted URL (GitHub Pages / Netlify). Test the form after deploying, not just from `file://`.

---

## Accessibility & performance notes

- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), descriptive `alt` text and `aria-label`s.
- Keyboard-navigable menu (Tab / Enter / Escape) with a visible focus outline and a skip link.
- Respects `prefers-reduced-motion` and `prefers-color-scheme`.
- Only two lightweight CDN dependencies (Google Fonts + Font Awesome icons) plus your own small CSS/JS.

---

## Quick checklist before you share the link

- [ ] Replaced `assets/profile.jpg` with your photo
- [ ] Replaced `assets/CV_Chhuon_Phearak.pdf` with your CV
- [ ] Set your GitHub URL (or removed the GitHub icon)
- [ ] Set your Formspree form ID (or kept the mailto fallback)
- [ ] Checked it on a phone width and a desktop width
- [ ] No errors in the browser console

Enjoy - and good luck with the job search!
