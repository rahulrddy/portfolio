import { TestBed, DeferBlockBehavior, DeferBlockState } from '@angular/core/testing';
import { App } from './app';
import { appConfig } from './app.config';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [App], providers: appConfig.providers, deferBlockBehavior: DeferBlockBehavior.Manual }).compileComponents();
  });

  it('renders the portfolio title and real career facts', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    for (const block of await fixture.getDeferBlocks()) await block.render(DeferBlockState.Complete);
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('h1')?.textContent).toContain('Rahul Origanti');
    expect(root.textContent).toContain('23 → 99%');
    expect(root.querySelector('a[href^="tel:"]')).toBeNull();
    expect(root.querySelectorAll('.case-study')).toHaveLength(5);
  });

  it('selects a skill category and renders only matching details', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    for (const block of await fixture.getDeferBlocks()) await block.render(DeferBlockState.Complete);
    fixture.componentInstance.filterSkills('frontend');
    fixture.detectChanges();
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelectorAll('.skill-panel')).toHaveLength(1);
    fixture.componentInstance.filterSkills('all');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('.skill-panel')).toHaveLength(3);
  });

  it('changes theme across the document', () => {
    const fixture = TestBed.createComponent(App);
    const original = fixture.componentInstance.mode();
    fixture.componentInstance.toggleTheme();
    expect(fixture.componentInstance.mode()).not.toBe(original);
    expect(document.documentElement.dataset['theme']).toBe(fixture.componentInstance.mode());
  });
});
