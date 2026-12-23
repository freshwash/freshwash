/*
 * Fresh Wash site script (loaded on index.html and quote.html).
 * - Service popup: before/after photo rows for the services that have job photos.
 * - Lightbox: full-size view of a popup photo.
 * - FAQ accordion.
 * - Keyboard support for the div-based toggles (role="button").
 * Every function checks that its elements exist, because quote.html has no popup, lightbox or FAQ.
 */

// Popup content for each service card that has photos.
// `pairs` holds one or more before/after rows; `label` (optional) prefixes the Before/After tags.
const serviceData = {
  pressure: {
    iconSvg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>',
    iconBg: '#dbeafe',
    iconColor: '#1a6bff',
    title: 'Pressure Washing',
    desc: "Over time, dirt, algae, moss, mold, and mildew build up on patios, walkways, and siding and make them look years older than they are. We match the method to the surface: professional-grade pressure washing where it's safe, and a soft wash (low pressure plus a professional cleaning solution) for siding and other delicate surfaces, so buildup comes off without the risk of high-pressure damage.",
    pairs: [
      {
        label: 'Siding',
        before: { src: 'imgs/wash-siding-2_before.jpg', alt: 'White vinyl siding on the side of a two-story house and its tall chimney, with patches of green streaks across the walls and the chimney.' },
        after:  { src: 'imgs/wash-siding-2_after.jpg',  alt: 'The same side of the house after washing: the white siding and chimney are clean, with the green streaks gone.' }
      },
      {
        label: 'Porch',
        before: { src: 'imgs/wash-porch_before.jpg', alt: 'Concrete front porch and steps outside green double doors, dull grey with dark stains and green patches.' },
        after:  { src: 'imgs/wash-porch_after.jpg',  alt: 'The same porch and steps after washing: the concrete is lighter and even in color, with the dark stains gone.' }
      },
      {
        label: 'Pavers',
        before: { src: 'imgs/wash-pavers_before.jpg', alt: 'Curved paver walkway between a lawn and garden beds, with weeds growing up between the pavers.' },
        after:  { src: 'imgs/wash-pavers_after.jpg',  alt: 'The same paver walkway after cleaning: the weeds between the pavers are gone and the pavers are freshly washed.' }
      }
    ]
  },
  landscaping: {
    iconSvg: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/></svg>',
    iconBg: '#d1fae5',
    iconColor: '#059669',
    title: 'Landscaping',
    desc: "Yard and landscaping work around your home. Tell us what you need and we'll put together a quote.",
    pairs: [
      {
        before: { src: 'imgs/landscape-wall_before.jpg', alt: 'Small bed under two gas meters against a brick wall, edged with a row of worn, mossy concrete blocks and loose broken bricks.' },
        after:  { src: 'imgs/landscape-wall_after.jpg',  alt: 'The same bed after: a new two-row wall of light grey split-face blocks now edges it.' }
      }
    ]
  }
};

// Element (the service card) that had focus before the popup opened, so focus can go back to it on close.
let focusBeforeModal = null;

// Build one photo tile (image + Before/After tag) for the popup grid.
// The image sits in a real <button>, so it opens full size from the keyboard too (Enter/Space);
// the button's accessible name is the photo's alt text.
function buildPhoto(photo, tagText) {
  const item = document.createElement('div');
  item.className = 'beforeafter-item';

  const img = document.createElement('img');
  img.src = photo.src;
  img.alt = photo.alt;

  const zoom = document.createElement('button');
  zoom.type = 'button';
  zoom.className = 'beforeafter-zoom';
  zoom.append(img);
  zoom.addEventListener('click', () => openLightbox(img, zoom));

  const tag = document.createElement('span');
  tag.className = 'beforeafter-label';
  tag.textContent = tagText;

  item.append(zoom, tag);
  return item;
}

// Fill the popup for one service and show it.
function openModal(service) {
  const d = serviceData[service];
  const overlay = document.getElementById('modalOverlay');
  if (!d || !overlay) return;

  const iconEl = document.getElementById('modalIcon');
  iconEl.innerHTML = d.iconSvg; // trusted, hard-coded SVG from serviceData
  iconEl.style.background = d.iconBg;
  iconEl.style.color = d.iconColor;
  document.getElementById('modalTitle').textContent = d.title;
  document.getElementById('modalDesc').textContent = d.desc;

  // One grid row per pair: before on the left, after on the right.
  const photos = document.getElementById('modalPhotos');
  photos.replaceChildren();
  d.pairs.forEach((pair) => {
    const prefix = pair.label ? pair.label + ' · ' : '';
    photos.append(
      buildPhoto(pair.before, prefix + 'Before'),
      buildPhoto(pair.after, prefix + 'After')
    );
  });

  focusBeforeModal = document.activeElement;
  overlay.classList.add('open');
  overlay.scrollTop = 0;                 // tall popups always start at the top
  document.body.style.overflow = 'hidden';
  overlay.querySelector('.modal-close').focus();
}

// Close the popup. When called from the overlay's click handler, only a click on the
// dark backdrop itself (not on the popup) closes it.
function closeModal(e) {
  if (e && e.target !== e.currentTarget) return;
  const overlay = document.getElementById('modalOverlay');
  if (!overlay || !overlay.classList.contains('open')) return;
  overlay.classList.remove('open');
  document.body.style.overflow = '';
  if (focusBeforeModal) focusBeforeModal.focus();
  focusBeforeModal = null;
}

// Photo button that opened the lightbox, so focus can go back to it on close.
let focusBeforeLightbox = null;

// Show a popup photo full size, with the same alt text as the clicked photo.
// `trigger` is the photo's button; focus moves to the lightbox's close button meanwhile.
function openLightbox(img, trigger) {
  const box = document.getElementById('lightbox');
  if (!box) return;
  const big = document.getElementById('lightboxImg');
  big.src = img.src;
  big.alt = img.alt;
  focusBeforeLightbox = trigger || null;
  box.classList.add('open');
  document.body.style.overflow = 'hidden';
  box.querySelector('.lightbox-close').focus();
}

// Close the lightbox and return focus to the photo it came from.
// The page stays locked if the popup is still open underneath.
function closeLightbox() {
  const box = document.getElementById('lightbox');
  if (!box || !box.classList.contains('open')) return;
  box.classList.remove('open');
  const overlay = document.getElementById('modalOverlay');
  if (!overlay || !overlay.classList.contains('open')) document.body.style.overflow = '';
  if (focusBeforeLightbox) focusBeforeLightbox.focus();
  focusBeforeLightbox = null;
}

// Escape closes the top layer first: the lightbox if it's open, otherwise the popup.
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  const box = document.getElementById('lightbox');
  if (box && box.classList.contains('open')) closeLightbox();
  else closeModal();
});

// Enter or Space on a focused div with role="button" (service popup cards, FAQ questions)
// acts like a click, matching a real <button>: Enter fires on key down, Space on key up.
// (Firing Space on key down would let its key up land on the popup's close button and shut it.)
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
