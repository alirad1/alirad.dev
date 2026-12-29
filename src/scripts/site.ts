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
    localStorage.setItem('theme', root.dataset.theme);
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

// photo galleries. it's a normal scroller underneath, so swiping works without any of this
for (const gallery of document.querySelectorAll<HTMLElement>('[data-gallery]')) {
  const track = gallery.querySelector<HTMLElement>('[data-track]')!;
  const shots = track.querySelectorAll('img');
  const thumbs = [...gallery.querySelectorAll<HTMLButtonElement>('[data-shot]')];
  const spoken = gallery.querySelector<HTMLElement>('[data-shot-now]')!;
  const number = gallery.querySelector<HTMLElement>('[data-shot-number]')!;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  let now = 0;

  const mark = (i: number) => {
    now = i;
    number.textContent = String(i + 1);
    thumbs.forEach((b, n) => (n === i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')));
  };
  const go = (i: number) => {
    const next = (i + thumbs.length) % thumbs.length;
    // going from the last photo to the first shouldn't fly past all the others
    const far = Math.abs(next - now) > 1 || still.matches;
    mark(next);
    track.scrollTo({ left: next * shots[0].getBoundingClientRect().width, behavior: far ? 'instant' : 'smooth' });
    spoken.textContent = `Photo ${next + 1} of ${thumbs.length}: ${shots[next].alt}`;
  };

  gallery.querySelectorAll<HTMLButtonElement>('[data-step]').forEach((b) => {
    b.addEventListener('click', () => go(now + Number(b.dataset.step)));
  });
  thumbs.forEach((b, i) => b.addEventListener('click', () => go(i)));
  // for swipes
  track.addEventListener('scrollend', () => mark(Math.round(track.scrollLeft / track.clientWidth)));
}
