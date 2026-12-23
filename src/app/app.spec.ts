import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
  });

  it('renders the portfolio title and real career facts', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('h1')?.textContent).toContain('Rahul Origanti');
    expect(root.textContent).toContain('23 → 99%');
    expect(root.querySelector('a[href^="tel:"]')).toBeNull();
    expect(root.querySelectorAll('.case-study')).toHaveLength(5);
  });

  it('selects a skill category and renders only matching details', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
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
