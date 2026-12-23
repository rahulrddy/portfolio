// Angular statically prerenders this content at build time. A modest native module
// adds interaction without making a visitor download or hydrate an entire SPA.
const root = document.documentElement;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const theme = document.querySelector<HTMLButtonElement>('.theme-toggle');
const map = document.querySelector<HTMLElement>('.architecture');
const layers = ['interface', 'service', 'data', 'delivery'];

function setTheme(mode: 'dark' | 'light', persist = false) {
  root.dataset['theme'] = mode;
  if (theme) {
    const next = mode === 'dark' ? 'light' : 'dark';
    theme.setAttribute('aria-label', `Switch to ${next} theme`);
    const icons = theme.querySelectorAll('svg');
    icons[0]?.classList.toggle('icon-hidden', mode !== 'dark');
    icons[1]?.classList.toggle('icon-hidden', mode !== 'light');
    const label = theme.querySelector('span');
    if (label) label.textContent = next[0].toUpperCase() + next.slice(1);
  }
  if (persist) { try { localStorage.setItem('portfolio-theme', mode); } catch { /* Storage blocked. */ } }
}
setTheme(root.dataset['theme'] === 'light' ? 'light' : 'dark');

function selectLayer(button: HTMLButtonElement) {
  if (!map) return;
  const id = button.dataset['layer'];
  const index = layers.indexOf(id ?? '');
  if (index === -1) return;
  map.querySelectorAll<HTMLButtonElement>('.map-node').forEach(node => {
    const active = node === button;
    node.classList.toggle('is-active', active);
    node.setAttribute('aria-pressed', String(active));
  });
  map.querySelectorAll<SVGElement>('.signal-path').forEach((path, i) => {
    path.classList.toggle('active', i === index);
    path.parentElement?.classList.add('interacted');
  });
  map.querySelectorAll<SVGElement>('.plate').forEach(plate => plate.classList.toggle('layer-focus', plate.classList.contains(`${id}-plate`)));
  const explainer = map.querySelector('.map-explainer');
  const eyebrow = explainer?.querySelector('.eyebrow');
  const detail = explainer?.querySelector('p');
  if (eyebrow) eyebrow.textContent = `ACTIVE LAYER / ${button.dataset['label'] ?? ''}`;
  if (detail) detail.textContent = button.dataset['description'] ?? '';
}

function filterSkills(id: string) {
  document.querySelectorAll<HTMLButtonElement>('[data-filter]').forEach(button => {
    const active = button.dataset['filter'] === id;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  document.querySelectorAll<HTMLElement>('[data-skill]').forEach(panel => {
    panel.hidden = id !== 'all' && panel.dataset['skill'] !== id;
  });
}

document.addEventListener('click', async event => {
  const target = event.target instanceof Element ? event.target.closest<HTMLButtonElement>('button') : null;
  if (!target) return;
  if (target === theme) {
    const next = root.dataset['theme'] === 'dark' ? 'light' : 'dark';
    const apply = () => setTheme(next, true);
    if (!reducedMotion.matches && typeof document.startViewTransition === 'function') document.startViewTransition(apply);
    else apply();
  } else if (target.matches('.map-node')) selectLayer(target);
  else if (target.dataset['filter']) filterSkills(target.dataset['filter']);
  else if (target.closest('.contact-actions') && target.matches('.outline')) {
    const status = document.querySelector('.copy-status');
    const email = document.querySelector('.contact-address')?.textContent?.trim();
    if (!status) return;
    try {
      if (!email || !navigator.clipboard) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(email);
      status.textContent = 'Email address copied.';
    } catch { status.textContent = 'Copy unavailable. Select the email address or use the email link.'; }
  }
});

let frame = 0;
let activeSpot: HTMLElement | null = null;
let coords: { x: number; y: number } | null = null;
function clearSpot() {
  if (activeSpot) ['--px','--py','--dx','--dy','--rx','--ry'].forEach(key => activeSpot?.style.removeProperty(key));
  activeSpot = null;
  coords = null;
}
document.addEventListener('pointermove', event => {
  if (event.pointerType !== 'mouse' || reducedMotion.matches) return;
  const next = event.target instanceof Element ? event.target.closest<HTMLElement>('.architecture,.metric-tile,.skill-panel') : null;
  if (next !== activeSpot) { clearSpot(); activeSpot = next; }
  if (!next) return;
  coords = { x: event.clientX, y: event.clientY };
  if (frame) return;
  frame = requestAnimationFrame(() => {
    frame = 0;
    if (!activeSpot || !coords) return;
    const rect = activeSpot.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = coords.x - rect.left, y = coords.y - rect.top;
    activeSpot.style.setProperty('--px', `${x}px`);
    activeSpot.style.setProperty('--py', `${y}px`);
    activeSpot.style.setProperty('--dx', `${(x / rect.width - .5)*12}px`);
    activeSpot.style.setProperty('--dy', `${(y / rect.height - .5)*12}px`);
    activeSpot.style.setProperty('--rx', `${(.5-y / rect.height)*1.5}deg`);
    activeSpot.style.setProperty('--ry', `${(x / rect.width-.5)*1.5}deg`);
  });
}, { passive: true });
document.addEventListener('pointerover', event => {
  if (event.pointerType !== 'mouse') return;
  const button = event.target instanceof Element ? event.target.closest<HTMLButtonElement>('.map-node') : null;
  if (button && button.getAttribute('aria-pressed') !== 'true') selectLayer(button);
}, { passive: true });
document.addEventListener('pointerout', event => {
  if (activeSpot && (!(event.relatedTarget instanceof Node) || !activeSpot.contains(event.relatedTarget))) clearSpot();
}, { passive: true });
// Scroll-driven motion is only needed after the reader starts scrolling.
addEventListener('scroll', () => root.classList.add('has-scrolled'), { once: true, passive: true });
if (!CSS.supports('animation-timeline:scroll()')) {
  let scrolling = false;
  const update = () => {
    if (scrolling) return;
    scrolling = true;
    requestAnimationFrame(() => {
      scrolling = false;
      const height = root.scrollHeight - innerHeight;
      root.style.setProperty('--read-progress', String(height > 0 ? Math.max(0,Math.min(1,scrollY/height)) : 0));
    });
  };
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update, { passive: true });
}

// Decorative ambient motion runs only when visible. It never rotates the
// selected semantic layer or announces changing states to screen readers.
// Users can pause it, and system reduced-motion / data-saver preferences win.
const motionToggle = document.querySelector<HTMLButtonElement>('.motion-toggle');
const ambientSurfaces = Array.from(document.querySelectorAll<HTMLElement>('[data-ambient]'));
const visibleSurfaces = new Set<HTMLElement>();
const connection = (navigator as Navigator & { connection?: EventTarget & { saveData?: boolean } }).connection;
const reducedData = matchMedia('(prefers-reduced-data: reduce)');
let paused = false;
try { paused = localStorage.getItem('portfolio-motion') === 'paused'; } catch { /* no persistent storage */ }
function motionAllowed() { return !reducedMotion.matches && !reducedData.matches && !connection?.saveData; }
function updateAmbientMotion() {
  const allowed = motionAllowed();
  for (const surface of ambientSurfaces) surface.classList.toggle('is-running', allowed && !paused && !document.hidden && visibleSurfaces.has(surface));
  if (!motionToggle) return;
  if (motionToggle.hidden === allowed) motionToggle.hidden = !allowed;
  const pressed = String(paused);
  if (motionToggle.getAttribute('aria-pressed') !== pressed) motionToggle.setAttribute('aria-pressed', pressed);
  const accessibleLabel = paused ? 'Resume ambient animation' : 'Pause ambient animation';
  if (motionToggle.getAttribute('aria-label') !== accessibleLabel) motionToggle.setAttribute('aria-label', accessibleLabel);
  const label = motionToggle.querySelector('span'); const labelText = paused ? 'Resume' : 'Pause';
  if (label && label.textContent !== labelText) label.textContent = labelText;
}
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const target = entry.target as HTMLElement;
      // The large illustrative panel should not wake as its top edge first
      // peeks into a phone viewport; ambient background still runs immediately.
      const threshold = target.classList.contains('architecture') ? 0.28 : 0.05;
      if (entry.isIntersecting && entry.intersectionRatio >= threshold) visibleSurfaces.add(target);
      else visibleSurfaces.delete(target);
    }
    updateAmbientMotion();
  }, { threshold: [0.05, 0.28] });
  for (const surface of ambientSurfaces) observer.observe(surface);
  motionToggle?.addEventListener('click', () => {
    paused = !paused;
    try { localStorage.setItem('portfolio-motion', paused ? 'paused' : 'running'); } catch { /* session choice still applies */ }
    updateAmbientMotion();
  });
  document.addEventListener('visibilitychange', updateAmbientMotion);
  reducedMotion.addEventListener('change', updateAmbientMotion);
  reducedData.addEventListener('change', updateAmbientMotion);
  connection?.addEventListener('change', updateAmbientMotion);
  updateAmbientMotion();
}
