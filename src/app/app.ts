import { Component, DestroyRef, inject, signal, PLATFORM_ID } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { PortfolioDataService } from './services/portfolio-data.service';
import { ArchitectureMap } from './components/architecture-map';

@Component({
  selector: 'app-root',
  imports: [ArchitectureMap],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  readonly data = inject(PortfolioDataService);
  private readonly document = inject(DOCUMENT);
  private readonly destroy = inject(DestroyRef);
  readonly mode = signal<'dark' | 'light'>('dark');
  readonly selectedSkill = signal('all');
  readonly emailStatus = signal('');
  readonly year = new Date().getFullYear();
  readonly filters = [
    { id: 'all', title: 'All skills' },
    ...this.data.skills.map(group => ({ id: group.id, title: group.title }))
  ];

  constructor() {
    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;
    const view = this.document.defaultView;
    if (!view) return;
    let saved: string | null = null;
    try { saved = view.localStorage.getItem('portfolio-theme'); } catch { /* Storage may be disabled. */ }
    this.mode.set(saved === 'light' || saved === 'dark' ? saved : (view.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark'));
    this.document.documentElement.dataset['theme'] = this.mode();
    // Use a compositor scroll timeline where available; JS only for older browsers.
    if (view.CSS?.supports('animation-timeline:scroll()')) return;
    let frame = 0;
    const updateProgress = () => {
      if (frame) return;
      frame = view.requestAnimationFrame(() => {
        frame = 0;
        const height = this.document.documentElement.scrollHeight - view.innerHeight;
        const ratio = height > 0 ? Math.min(1, Math.max(0, view.scrollY / height)) : 0;
        this.document.documentElement.style.setProperty('--read-progress', String(ratio));
      });
    };
    view.addEventListener('scroll', updateProgress, { passive: true });
    view.addEventListener('resize', updateProgress, { passive: true });
    this.destroy.onDestroy(() => {
      view.removeEventListener('scroll', updateProgress);
      view.removeEventListener('resize', updateProgress);
      if (frame) view.cancelAnimationFrame(frame);
    });
  }

  toggleTheme() {
    const next = this.mode() === 'dark' ? 'light' : 'dark';
    const apply = () => {
      this.mode.set(next);
      this.document.documentElement.dataset['theme'] = next;
      try { this.document.defaultView?.localStorage.setItem('portfolio-theme', next); } catch { /* Keep session preference. */ }
    };
    const view = this.document.defaultView;
    // Transition complete snapshots rather than mixing dark text and light backgrounds.
    if (view && typeof this.document.startViewTransition === 'function' &&
        !view.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      this.document.startViewTransition(apply);
    } else {
      apply();
    }
  }

  filterSkills(id: string) {
    if (this.filters.some(filter => filter.id === id)) this.selectedSkill.set(id);
  }

  async copyEmail() {
    try {
      const clipboard = this.document.defaultView?.navigator.clipboard;
      if (!clipboard) throw new Error('Clipboard unavailable');
      await clipboard.writeText(this.data.email);
      this.emailStatus.set('Email address copied.');
    } catch {
      this.emailStatus.set('Copy unavailable. Select the email address or use the email link.');
    }
  }

  spotlight(event: PointerEvent) {
    const view = this.document.defaultView;
    if (event.pointerType !== 'mouse' || view?.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const element = event.currentTarget as HTMLElement;
    const rect = element.getBoundingClientRect();
    element.style.setProperty('--px', `${event.clientX - rect.left}px`);
    element.style.setProperty('--py', `${event.clientY - rect.top}px`);
    element.style.setProperty('--rx', `${(0.5 - (event.clientY - rect.top) / rect.height) * 1.5}deg`);
    element.style.setProperty('--ry', `${((event.clientX - rect.left) / rect.width - 0.5) * 1.5}deg`);
  }

  resetSpotlight(event: PointerEvent) {
    const element = event.currentTarget as HTMLElement;
    for (const key of ['--px', '--py', '--rx', '--ry']) element.style.removeProperty(key);
  }
}
