import { DOCUMENT, effect, inject, Service, signal } from '@angular/core';

type themeType = 'light' | 'dark';

@Service()
export class ThemeService {
  private readonly systemDarkQuery = window.matchMedia('(prefers-color-scheme: dark)');
  private readonly theme = signal<themeType>(this.themeFrom(this.systemDarkQuery.matches));
  private readonly document = inject(DOCUMENT);
  readonly publicTheme = this.theme.asReadonly();

  constructor() {
    this.systemDarkQuery.addEventListener('change', (e) => {
      this.theme.set(this.themeFrom(e.matches));

    });
  }

  private readonly applyTheme = effect(() => {
    this.document.documentElement.classList.toggle('dark', this.theme() === 'dark');
  });

  private themeFrom(isDark: boolean): themeType {
    return isDark ? 'dark' : 'light';
  };

  toggle() {
    this.theme.update((current) => current === 'dark' ? 'light' : 'dark');
  }


}
