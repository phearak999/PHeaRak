/**
 * Shared behaviour for the controls that deliberately expose no URL: the social
 * icon buttons and the "Request CV" buttons. Instead of navigating anywhere they
 * bring the visitor to the contact form, then briefly highlight it so the reason
 * for the movement is obvious.
 */

const HIGHLIGHT_CLASS = "form-highlight";
const HIGHLIGHT_MS = 1600;
/** Used when the browser has no `scrollend` event to tell us the scroll settled. */
const SETTLE_FALLBACK_MS = 1200;

function highlightForm() {
  const form = document.querySelector<HTMLElement>(".contact-form");
  if (!form) return;

  // Restart the animation if it is already part-way through from an earlier click.
  form.classList.remove(HIGHLIGHT_CLASS);
  void form.offsetWidth;
  form.classList.add(HIGHLIGHT_CLASS);

  window.setTimeout(() => form.classList.remove(HIGHLIGHT_CLASS), HIGHLIGHT_MS);
}

function highlightWhenScrollSettles(reducedMotion: boolean) {
  // With reduced motion the jump is instant, so there is nothing to wait for.
  if (reducedMotion) {
    highlightForm();
    return;
  }

  let finished = false;

  const finish = () => {
    if (finished) return;
    finished = true;
    window.removeEventListener("scrollend", finish);
    window.clearTimeout(fallbackId);
    highlightForm();
  };

  const fallbackId = window.setTimeout(finish, SETTLE_FALLBACK_MS);

  if ("onscrollend" in window) {
    window.addEventListener("scrollend", finish);
  }
}

/**
 * Scrolls to the contact section. `scrollIntoView` handles both directions, so
 * this works whether the visitor is above or below the section.
 */
export default function scrollToContact() {
  const target = document.getElementById("contact");
  if (!target) return;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  target.scrollIntoView({
    behavior: reducedMotion ? "auto" : "smooth",
    block: "start",
  });

  highlightWhenScrollSettles(reducedMotion);
}

/**
 * Used by "Let's Chat", which already sits inside the contact section. Rather
 * than scrolling somewhere the visitor already is, it puts the cursor straight
 * in the form and highlights it.
 */
export function focusContactForm() {
  scrollToContact();

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  window.setTimeout(
    () => document.querySelector<HTMLInputElement>("#name")?.focus(),
    reducedMotion ? 0 : SETTLE_FALLBACK_MS,
  );
}
