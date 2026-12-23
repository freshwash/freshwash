/*
 * Fresh Wash site script (loaded on index.html and quote.html).
 * - Lightbox: full-size view of a homepage job photo.
 * - FAQ accordion.
 * - Keyboard support for the div-based toggles (role="button").
 * Every function checks that its elements exist, because quote.html has no lightbox or FAQ.
 */

// Photo button that opened the lightbox, so focus can go back to it on close.
let focusBeforeLightbox = null;

// Show a job photo full size, with the same alt text as the clicked photo.
// `trigger` is the photo's button (data-full holds the large file); focus moves to the lightbox's close button meanwhile.
function openLightbox(img, trigger) {
  const box = document.getElementById('lightbox');
  if (!box) return;
  const big = document.getElementById('lightboxImg');
  big.src = trigger.dataset.full;
  big.alt = img.alt;
  focusBeforeLightbox = trigger;
  box.classList.add('open');
  document.body.style.overflow = 'hidden';
  box.querySelector('.lightbox-close').focus();
}

// Close the lightbox and return focus to the photo it came from.
function closeLightbox() {
  const box = document.getElementById('lightbox');
  if (!box || !box.classList.contains('open')) return;
  box.classList.remove('open');
  document.body.style.overflow = '';
  if (focusBeforeLightbox) focusBeforeLightbox.focus();
  focusBeforeLightbox = null;
}

// Homepage job photos: each one is a button that opens its full-size version.
document.querySelectorAll('.photo').forEach((btn) => {
  btn.addEventListener('click', () => openLightbox(btn.querySelector('img'), btn));
});

// The lightbox is modal: Escape closes it, and Tab stays on its only control, the close button.
document.addEventListener('keydown', (e) => {
  const box = document.getElementById('lightbox');
  if (!box || !box.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'Tab') { e.preventDefault(); box.querySelector('.lightbox-close').focus(); }
});

// Enter or Space on a focused div with role="button" (FAQ questions)
// acts like a click, matching a real <button>: Enter fires on key down, Space on key up.
function isDivButton(el) {
  return el instanceof HTMLElement && el.tagName !== 'BUTTON' && el.getAttribute('role') === 'button';
}
document.addEventListener('keydown', (e) => {
  if (!isDivButton(e.target)) return;
  if (e.key === 'Enter') { e.preventDefault(); e.target.click(); }
  if (e.key === ' ') e.preventDefault(); // stop Space from scrolling the page
});
document.addEventListener('keyup', (e) => {
  if (e.key === ' ' && isDivButton(e.target)) e.target.click();
});

// Size an open FAQ answer to its text, so long answers are never cut off.
// The CSS adds the answer's bottom padding on top of this height.
function sizeFaqAnswer(item) {
  const answer = item.querySelector('.faq-answer');
  answer.style.setProperty('--answer-height', answer.scrollHeight + 'px');
}

// Open the clicked FAQ item and close the others (clicking an open item closes it).
function toggleFaq(item) {
  const wasOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach((i) => {
    i.classList.remove('open');
    i.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
  });
  if (!wasOpen) {
    sizeFaqAnswer(item);
    item.classList.add('open');
    item.querySelector('.faq-question').setAttribute('aria-expanded', 'true');
  }
}

// Text rewraps when the window size changes, so re-measure the open answer.
window.addEventListener('resize', () => {
  const open = document.querySelector('.faq-item.open');
  if (open) sizeFaqAnswer(open);
});
