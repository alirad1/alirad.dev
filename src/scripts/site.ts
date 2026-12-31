// navbar and dark mode. everything else on the page is plain html.

const root = document.documentElement;

const theme = document.getElementById('themeToggle');
const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');

function showTheme(): void {
  const dark = root.dataset.theme === 'dark';
  theme?.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  if (themeColor) themeColor.content = dark ? '#313338' : '#ffffff';
}

showTheme();
theme?.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try {
    localStorage.setItem('color-mode', root.dataset.theme);
  } catch {
    // private mode, it just won't be remembered
  }
  showTheme();
});

// phone menu
const nav = document.querySelector<HTMLElement>('.nav');
const menu = document.getElementById('menuToggle');

function setMenu(open: boolean): void {
  nav?.classList.toggle('is-open', open);
  menu?.setAttribute('aria-expanded', String(open));
}

menu?.addEventListener('click', () => setMenu(!nav?.classList.contains('is-open')));
document.getElementById('navLinks')?.addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || !nav?.classList.contains('is-open')) return;
  setMenu(false);
  menu?.focus();
});

// underline the section you're in. the last one that crossed the top third wins
const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-nav]')];
const spots = links.flatMap((a) => document.getElementById(a.dataset.nav!) ?? []);

if (spots.length) {
  let waiting = false;

  const mark = () => {
    waiting = false;
    const line = window.innerHeight / 3;
    const atEnd = window.innerHeight + window.scrollY >= root.scrollHeight - 4;
    const now = atEnd ? spots.at(-1) : spots.findLast((s) => s.getBoundingClientRect().top <= line);
    for (const a of links) {
      if (a.dataset.nav === now?.id) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    }
  };

  window.addEventListener(
    'scroll',
    () => {
      if (waiting) return;
      waiting = true;
      requestAnimationFrame(mark);
    },
    { passive: true },
  );
  mark();
}

// the hero already has an alibot button, so the navbar one waits until that's gone
const heroBot = document.getElementById('heroBot');
if (heroBot && nav) {
  new IntersectionObserver(([e]) => nav.classList.toggle('past-hero', !e.isIntersecting), {
    rootMargin: '-72px 0px 0px',
  }).observe(heroBot);
}

// wait for the hero photos before they start popping in, but not forever
const collage = document.getElementById('collage');
if (collage) {
  const loaded = [...collage.querySelectorAll('img')].map((img) => img.decode().catch(() => {}));
  const longEnough = new Promise((done) => setTimeout(done, 1800));
  void Promise.race([Promise.all(loaded), longEnough]).then(() => collage.classList.add('is-ready'));
}

// stacks of photos. the front one gets thrown to the left and slides in at the back
const still = window.matchMedia('(prefers-reduced-motion: reduce)');

for (const gallery of document.querySelectorAll<HTMLElement>('[data-gallery]')) {
  const stack = gallery.querySelector<HTMLElement>('[data-stack]')!;
  const cards = [...stack.children] as HTMLElement[];
  const number = gallery.querySelector<HTMLElement>('[data-shot-number]')!;
  const spoken = gallery.querySelector<HTMLElement>('[data-shot-now]')!;
  const thrown = 'translateX(-72%) rotate(-13deg)';
  let order = [...cards]; // front to back

  const place = () => {
    order.forEach((card, i) => (card.dataset.at = String(i)));
    const n = cards.indexOf(order[0]) + 1;
    number.textContent = String(n);
    spoken.textContent = `Photo ${n} of ${cards.length}: ${order[0].querySelector('img')!.alt}`;
  };

  const go = (step: number) => {
    const card = step > 0 ? order[0] : order.at(-1)!;
    const from = getComputedStyle(card).transform; // it might be halfway through a drag
    order = step > 0 ? [...order.slice(1), card] : [card, ...order.slice(0, -1)];
    card.style.transform = '';
    place();
    if (still.matches) return;
    const [before, after] = step > 0 ? [20, 0] : [0, 20];
    card.getAnimations().forEach((a) => a.cancel());
    card.animate(
      [
        { transform: from, zIndex: before, easing: 'cubic-bezier(0.3, 0, 0.3, 1)' },
        { transform: thrown, zIndex: before, offset: 0.45 },
        { transform: thrown, zIndex: after, offset: 0.451, easing: 'cubic-bezier(0.2, 0.9, 0.3, 1)' },
        { zIndex: after },
      ],
      620,
    );
  };

  gallery.querySelectorAll<HTMLButtonElement>('[data-step]').forEach((b) => {
    b.addEventListener('click', () => go(Number(b.dataset.step)));
  });

  // drag the front photo, or just tap it
  let start: number | null = null;
  let dx = 0;
  const drop = () => {
    start = null;
    stack.classList.remove('is-held');
    order[0].style.transform = '';
  };
  stack.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    start = e.clientX;
    dx = 0;
    stack.setPointerCapture(e.pointerId);
    stack.classList.add('is-held');
  });
  stack.addEventListener('pointermove', (e) => {
    if (start === null) return;
    dx = e.clientX - start;
    // pulling right brings the last one back, so the front one only gives a little
    order[0].style.transform = dx < 0 ? `translateX(${dx}px) rotate(${dx / 40}deg)` : `translateX(${dx / 5}px)`;
  });
  stack.addEventListener('pointerup', () => {
    if (start === null) return;
    const step = dx > 50 ? -1 : dx < -50 || Math.abs(dx) < 6 ? 1 : 0;
    if (step > 0) go(1);
    drop();
    if (step < 0) go(-1);
  });
  stack.addEventListener('pointercancel', drop);

  // starts as a neat pile, then fans out once you get to it
  stack.classList.add('is-neat');
  const seen = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return;
      stack.classList.remove('is-neat');
      seen.disconnect();
    },
    { threshold: 0.45 },
  );
  seen.observe(stack);
}
