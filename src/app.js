const reader = document.querySelector('#reader');
const passages = [...reader.querySelectorAll('.passage')];
const previous = document.querySelector('#previous');
const next = document.querySelector('#next');
const position = document.querySelector('#position');
const progress = document.querySelector('#progress');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let current = 0;
let touchStart;

function setProgress(animate) {
  const scaleX = (current + 1) / passages.length;
  const gsap = globalThis.gsap;
  gsap?.killTweensOf(progress);
  if (animate && gsap && !reducedMotion.matches) {
    gsap.to(progress, { scaleX, duration: 0.22, ease: 'power2.out' });
  } else {
    progress.style.transform = `scaleX(${scaleX})`;
  }
}

function updatePosition() {
  const index = passages.findLastIndex(passage => passage.offsetTop <= reader.scrollTop + 2);
  if (index < 0 || index === current) return;
  current = index;
  previous.setAttribute('aria-disabled', String(current === 0));
  next.setAttribute('aria-disabled', String(current === passages.length - 1));
  position.textContent = `${current + 1} of ${passages.length}`;
  setProgress(true);
}

function move(direction) {
  const passage = passages[current + direction];
  if (passage) {
    reader.scrollTo({ top: passage.offsetTop, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
  }
}

reader.addEventListener('scroll', updatePosition, { passive: true });
previous.addEventListener('click', () => move(-1));
next.addEventListener('click', () => move(1));

// Turn one passage on a short swipe. Tall passages keep native vertical scroll.
const sizes = new ResizeObserver(() => {
  for (const passage of passages) {
    passage.classList.toggle('swipe-to-turn', passage.offsetHeight <= reader.clientHeight);
  }
});
sizes.observe(reader);
for (const passage of passages) sizes.observe(passage);

reader.addEventListener('pointerdown', event => {
  if (event.pointerType !== 'touch') return;
  touchStart = event.isPrimary && event.target.closest('.swipe-to-turn')
    ? { id: event.pointerId, x: event.clientX, y: event.clientY }
    : undefined;
});

reader.addEventListener('pointerup', event => {
  if (touchStart?.id !== event.pointerId) return;
  const vertical = touchStart.y - event.clientY;
  const horizontal = touchStart.x - event.clientX;
  touchStart = undefined;
  if (Math.abs(vertical) >= 48 && Math.abs(vertical) > Math.abs(horizontal)) {
    move(Math.sign(vertical));
  }
});

reader.addEventListener('pointercancel', () => { touchStart = undefined; });

document.addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;

  // If zoom or a short viewport makes the current passage taller than the
  // reader, let arrow keys scroll its text before they turn the passage.
  const passage = passages[current];
  const direction = event.key === 'ArrowUp' ? -1 : 1;
  const insidePassage = direction === 1
    ? reader.scrollTop + reader.clientHeight < passage.offsetTop + passage.offsetHeight - 2
    : reader.scrollTop > passage.offsetTop + 2;
  event.preventDefault();
  if (insidePassage) {
    reader.scrollBy({ top: direction * 48 });
  } else {
    move(direction);
  }
});

setProgress(false);
updatePosition();
reducedMotion.addEventListener('change', () => setProgress(false));
