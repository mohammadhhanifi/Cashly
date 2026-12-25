import { DOCUMENT, effect, inject, Service, signal } from '@angular/core';

type ThemeType = 'light' | 'dark';
const THEME_KEY = 'cashly-theme';

@Service()
export class ThemeService {
  private readonly systemDarkQuery = window.matchMedia('(prefers-color-scheme: dark)');
  private readonly theme = signal<ThemeType>(this.getInitialTheme());
  private readonly document = inject(DOCUMENT);
  readonly publicTheme = this.theme.asReadonly();

  constructor() {
    this.systemDarkQuery.addEventListener('change', (e) => {
      if (this.readSavedTheme() === null) {
        this.theme.set(this.themeFrom(e.matches));
      }
    });
  }

  private readonly applyTheme = effect(() => {
    this.document.documentElement.classList.toggle('dark', this.theme() === 'dark');
  });

  toggle() {
    this.theme.update((current) => (current === 'dark' ? 'light' : 'dark'));
    localStorage.setItem(THEME_KEY, this.theme());
  }

  private getInitialTheme(): ThemeType {
    return this.readSavedTheme() ?? this.themeFrom(this.systemDarkQuery.matches);
  }

  private readSavedTheme(): ThemeType | null {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === 'light' || saved === 'dark' ? saved : null;
  }

  private themeFrom(isDark: boolean): ThemeType {
    return isDark ? 'dark' : 'light';
  }
}
