/* ==============================================================
   Chhuon Phearak - Portfolio scripts (vanilla JS, no libraries)

   Features
   1.  Theme toggle (dark / light) with localStorage memory
   2.  Mobile hamburger menu (keyboard + Escape + click-outside)
   3.  Sticky navbar shadow on scroll
   4.  Active-link highlighting via IntersectionObserver (scrollspy)
   5.  Scroll-reveal animations via IntersectionObserver
   6.  Back-to-top button
   7.  Contact form validation + Formspree submit + mailto fallback

   You normally will not need to edit this file - all editable text
   lives in index.html.
   ============================================================== */

(function () {
  'use strict';

  /* Small helpers */
  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /* ============================================================
     1. THEME TOGGLE
     The initial theme is applied by the inline script in <head>
     (prevents a flash). Here we just handle the button + memory.
     ============================================================ */
  const root = document.documentElement;
  const themeToggle = $('#theme-toggle');

  function currentTheme() {
    return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function syncTogglePressed() {
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', String(currentTheme() === 'dark'));
    }
  }
  syncTogglePressed();

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      const next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) { /* storage blocked */ }
      syncTogglePressed();
    });
  }

  /* ============================================================
     2. MOBILE MENU (hamburger)
     ============================================================ */
  const navToggle = $('#nav-toggle');
  const navMenu   = $('#nav-menu');

  function openMenu() {
    navMenu.classList.add('is-open');
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Close menu');
  }
  function closeMenu() {
    navMenu.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open menu');
  }
  function isMenuOpen() {
    return navMenu.classList.contains('is-open');
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      isMenuOpen() ? closeMenu() : openMenu();
    });

    /* Close after clicking a link */
    $$('.nav__link, .nav__cv', navMenu).forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    /* Close on Escape and return focus to the toggle */
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isMenuOpen()) {
        closeMenu();
        navToggle.focus();
      }
    });

    /* Close when clicking outside the menu */
    document.addEventListener('click', function (e) {
      if (!isMenuOpen()) return;
      const withinMenu   = navMenu.contains(e.target);
      const withinToggle = navToggle.contains(e.target);
      if (!withinMenu && !withinToggle) closeMenu();
    });

    /* Reset menu state if the viewport grows back to desktop */
    window.addEventListener('resize', function () {
      if (window.innerWidth > 860 && isMenuOpen()) closeMenu();
    });
  }

  /* ============================================================
     3. STICKY NAVBAR SHADOW ON SCROLL
     ============================================================ */
  const navbar = $('#navbar');
  const toTop  = $('#to-top');

  function onScroll() {
    const y = window.scrollY;
    if (navbar) navbar.classList.toggle('is-scrolled', y > 8);
    if (toTop)  toTop.classList.toggle('is-visible', y > 500);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Back-to-top click */
  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ============================================================
     4. ACTIVE-LINK HIGHLIGHTING (scrollspy)
     Highlights the nav link for the section currently in view.
     ============================================================ */
  const sections = $$('main section[id]');
  const navLinks = $$('.nav__link');
  const linkById = {};
  navLinks.forEach((link) => {
    const id = link.getAttribute('href').replace('#', '');
    linkById[id] = link;
  });

  function setActive(id) {
    navLinks.forEach((l) => l.classList.remove('is-active'));
    if (linkById[id]) linkById[id].classList.add('is-active');
  }

  if ('IntersectionObserver' in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      /* A section counts as "active" when it crosses the upper third. */
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach((s) => spy.observe(s));
  }

  /* ============================================================
     5. SCROLL-REVEAL ANIMATIONS
     Elements with .reveal fade/slide in once when they appear.
     ============================================================ */
  const revealEls = $$('.reveal');

  if ('IntersectionObserver' in window && revealEls.length) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target); /* reveal only once */
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    /* No IntersectionObserver support -> just show everything. */
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ============================================================
     6. CONTACT FORM: validation + Formspree submit
     ============================================================ */
  const form   = $('#contact-form');
  const status = $('#form-status');

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setError(fieldName, message) {
    const input = $('#' + fieldName);
    const errEl = $('[data-error-for="' + fieldName + '"]');
    const field = input ? input.closest('.field') : null;
    if (errEl) errEl.textContent = message || '';
    if (field) field.classList.toggle('has-error', Boolean(message));
    if (input) input.setAttribute('aria-invalid', message ? 'true' : 'false');
  }

  function validate() {
    let ok = true;
    const name    = $('#name').value.trim();
    const email   = $('#email').value.trim();
    const message = $('#message').value.trim();

    if (!name)  { setError('name', 'Please enter your name.'); ok = false; }
    else setError('name', '');

    if (!email)               { setError('email', 'Please enter your email.'); ok = false; }
    else if (!emailRe.test(email)) { setError('email', 'Please enter a valid email address.'); ok = false; }
    else setError('email', '');

    if (!message)                 { setError('message', 'Please enter a message.'); ok = false; }
    else if (message.length < 10) { setError('message', 'A little more detail, please (10+ characters).'); ok = false; }
    else setError('message', '');

    return ok;
  }

  function setStatus(msg, type) {
    if (!status) return;
    status.textContent = msg;
    status.classList.remove('is-success', 'is-error');
    if (type) status.classList.add('is-' + type);
  }

  if (form) {
    /* Clear an error as soon as the user fixes a field */
    ['name', 'email', 'message'].forEach((f) => {
      const el = $('#' + f);
      if (el) el.addEventListener('input', () => setError(f, ''));
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      setStatus('', null);

      if (!validate()) {
        setStatus('Please fix the highlighted fields.', 'error');
        return;
      }

      const action = form.getAttribute('action') || '';
      const submitBtn = $('.contact__submit', form);
      const label = submitBtn ? $('.btn__label', submitBtn) : null;

      /* If the Formspree ID has not been set yet, fall back to a
         pre-filled mailto: so the form still "works". */
      if (action.indexOf('YOUR_FORM_ID') !== -1) {
        const name    = encodeURIComponent($('#name').value.trim());
        const email   = encodeURIComponent($('#email').value.trim());
        const message = encodeURIComponent($('#message').value.trim());
        const body    = 'Name: ' + name + '%0D%0AEmail: ' + email + '%0D%0A%0D%0A' + message;
        window.location.href =
          'mailto:jessnophearak@gmail.com?subject=' +
          encodeURIComponent('Portfolio contact from ' + $('#name').value.trim()) +
          '&body=' + body;
        setStatus('Opening your email app... (Tip: set your Formspree ID to send from here directly.)', 'success');
        return;
      }

      /* Otherwise submit to Formspree via fetch (AJAX). */
      const data = new FormData(form);
      if (submitBtn) submitBtn.disabled = true;
      if (label) label.textContent = 'Sending...';

      fetch(action, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' }
      })
        .then((res) => {
          if (res.ok) {
            form.reset();
            setStatus('Thanks! Your message has been sent. I will get back to you soon.', 'success');
          } else {
            return res.json().then((d) => {
              const msg = d && d.errors ? d.errors.map((x) => x.message).join(', ')
                                        : 'Something went wrong. Please try again.';
              setStatus(msg, 'error');
            });
          }
        })
        .catch(() => {
          setStatus('Network error. Please email jessnophearak@gmail.com instead.', 'error');
        })
        .finally(() => {
          if (submitBtn) submitBtn.disabled = false;
          if (label) label.textContent = 'Send Message';
        });
    });
  }

  /* ============================================================
     7. FOOTER YEAR (keeps the copyright current automatically)
     Comment this out if you prefer to hard-code the year in HTML.
     ============================================================ */
  // (Intentionally left to the HTML - the copyright shows 2026 as written.)
})();
