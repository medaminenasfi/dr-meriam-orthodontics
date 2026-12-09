import { Injectable, effect, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { LanguageService } from '../services/language.service';
import { environment } from '../../../environments/environment';

/**
 * Route `title` values are i18n keys (e.g. 'titles.faq'). The document title is
 * translated, re-applied when the language changes, and the canonical URL follows
 * the current route.
 */
@Injectable({ providedIn: 'root' })
export class I18nTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly lang = inject(LanguageService);
  private readonly document = inject(DOCUMENT);
  private key = 'titles.home';
  private url = '/';

  constructor() {
    super();
    effect(() => {
      this.lang.lang();
      this.lang.ready();
      this.apply();
    });
  }

  override updateTitle(snapshot: RouterStateSnapshot): void {
    this.key = this.buildTitle(snapshot) ?? 'titles.home';
    this.url = snapshot.url.split(/[?#]/)[0] || '/';
    this.apply();
  }

  /** Builds the full document title for a key (exposed for tests). */
  format(key: string): string {
    const page = this.lang.t(key);
    if (key === 'titles.home') return page;
    return `${page} — ${this.lang.t('titles.suffix')}`;
  }

  private apply(): void {
    this.title.setTitle(this.format(this.key));
    this.updateCanonical();
  }

  private updateCanonical(): void {
    const link = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link || !environment.siteUrl) return;
    link.href = environment.siteUrl + (this.url === '/' ? '/' : this.url);
  }
}
