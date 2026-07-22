/* ==============================================================
   PHeaRak - Portfolio scripts (vanilla JS, no libraries)

   1. Typewriter hero effect (types + deletes, blinking cursor)
   2. Mobile hamburger menu (slide-in panel + keyboard + Escape)
   3. Sticky header background on scroll
   4. Active-link highlighting via IntersectionObserver (scrollspy)
   5. Scroll-reveal animations via IntersectionObserver
   6. Back-to-top button
   7. Contact form validation + Formspree submit + mailto fallback

   Editable text lives in index.html. The one thing you may want to
   tweak here is the ROLES array just below.
   ============================================================== */

(function () {
  'use strict';

  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ============================================================
     1. TYPEWRITER EFFECT
     << EDIT: change the roles that type in the hero here. >>
     ============================================================ */
  const ROLES = [
    'Electrical and Electronics Engineer',
    '2D Designer for MEP (Mechanical, Electrical, and Plumbing)',
    '3D Designer for Electrical and Plumbing Systems',
    'ELV (Extra Low Voltage) and Outdoor Dialux Lighting Designer',
    'Youtuber | Creator | Researcher | Developer | Technology Enthusiast | Gamer | Anime Enthusiast'
  ];

  const typedEl = $('#typed-text');

  if (typedEl) {
    if (reduceMotion) {
      /* No animation: just show the first role. */
      typedEl.textContent = ROLES[0];
    } else {
      const TYPE_SPEED = 70;    /* ms per character typed   */
      const DELETE_SPEED = 35;  /* ms per character deleted */
      const HOLD_FULL = 1600;   /* pause on a complete word */
      const HOLD_EMPTY = 350;   /* pause before next word   */

      let roleIndex = 0;
      let charIndex = 0;
      let deleting = false;

      function tick() {
        const current = ROLES[roleIndex];

        if (!deleting) {
          charIndex++;
          typedEl.textContent = current.slice(0, charIndex);
          if (charIndex === current.length) {
            deleting = true;
            return setTimeout(tick, HOLD_FULL);
          }
          return setTimeout(tick, TYPE_SPEED);
        } else {
          charIndex--;
          typedEl.textContent = current.slice(0, charIndex);
          if (charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % ROLES.length; /* loop */
            return setTimeout(tick, HOLD_EMPTY);
          }
          return setTimeout(tick, DELETE_SPEED);
        }
      }
      tick();
    }
  }

  /* ============================================================
     2. MOBILE MENU (hamburger + slide-in panel)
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
  const isMenuOpen = () => navMenu.classList.contains('is-open');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => (isMenuOpen() ? closeMenu() : openMenu()));

    $$('.nav__link', navMenu).forEach((link) => link.addEventListener('click', closeMenu));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isMenuOpen()) { closeMenu(); navToggle.focus(); }
    });

    document.addEventListener('click', (e) => {
      if (!isMenuOpen()) return;
      if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) closeMenu();
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 995 && isMenuOpen()) closeMenu();
    });
  }

  /* ============================================================
     3. STICKY HEADER + BACK-TO-TOP VISIBILITY
     ============================================================ */
  const header = $('#header');
  const toTop  = $('#to-top');

  function onScroll() {
    const y = window.scrollY;
    if (header) header.classList.toggle('is-scrolled', y > 8);
    if (toTop)  toTop.classList.toggle('is-visible', y > 500);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ============================================================
     4. ACTIVE-LINK HIGHLIGHTING (scrollspy)
     ============================================================ */
  const sections = $$('main section[id]');
  const navLinks = $$('.nav__link');
  const linkById = {};
  navLinks.forEach((link) => {
    linkById[link.getAttribute('href').replace('#', '')] = link;
  });

  function setActive(id) {
    navLinks.forEach((l) => l.classList.remove('is-active'));
    if (linkById[id]) linkById[id].classList.add('is-active');
  }

  if ('IntersectionObserver' in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); }),
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach((s) => spy.observe(s));
  }

  /* ============================================================
     5. SCROLL-REVEAL ANIMATIONS
     ============================================================ */
  const revealEls = $$('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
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

    if (!name) { setError('name', 'Please enter your name.'); ok = false; } else setError('name', '');

    if (!email) { setError('email', 'Please enter your email.'); ok = false; }
    else if (!emailRe.test(email)) { setError('email', 'Please enter a valid email address.'); ok = false; }
    else setError('email', '');

    if (!message) { setError('message', 'Please enter a message.'); ok = false; }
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

      /* If the Formspree ID is not set yet, fall back to a pre-filled mailto. */
      if (action.indexOf('YOUR_FORM_ID') !== -1) {
        const nameVal = $('#name').value.trim();
        const body = 'Name: ' + nameVal +
                     '%0D%0AEmail: ' + $('#email').value.trim() +
                     '%0D%0A%0D%0A' + encodeURIComponent($('#message').value.trim());
        window.location.href =
          'mailto:jessnophearak@gmail.com?subject=' +
          encodeURIComponent('Portfolio contact from ' + nameVal) + '&body=' + body;
        setStatus('Opening your email app... (Tip: set your Formspree ID to send from here directly.)', 'success');
        return;
      }

      const data = new FormData(form);
      if (submitBtn) submitBtn.disabled = true;
      if (label) label.textContent = 'Sending...';

      fetch(action, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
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
        .catch(() => setStatus('Network error. Please email jessnophearak@gmail.com instead.', 'error'))
        .finally(() => {
          if (submitBtn) submitBtn.disabled = false;
          if (label) label.textContent = 'Send Message';
        });
    });
  }
})();
