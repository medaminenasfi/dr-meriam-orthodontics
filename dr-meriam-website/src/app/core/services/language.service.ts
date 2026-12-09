import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { DOCUMENT } from '@angular/common';
import { firstValueFrom } from 'rxjs';

export type Lang = 'fr' | 'ar' | 'en';

export const LANGS: readonly Lang[] = ['fr', 'ar', 'en'];

const STORAGE_KEY = 'dr-meriam-lang';

/** Values for one piece of text in each language; `en` falls back to `fr`. */
export interface Localized<T = string> {
  fr: T;
  ar: T;
  en?: T;
}

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly http = inject(HttpClient);
  private readonly document = inject(DOCUMENT);

  readonly lang = signal<Lang>(this.readStoredLang());
  private readonly dict = signal<Record<string, unknown>>({});
  readonly ready = signal(false);

  readonly isRtl = computed(() => this.lang() === 'ar');
  readonly dir = computed(() => (this.isRtl() ? 'rtl' : 'ltr'));

  private initPromise?: Promise<void>;

  /**
   * Loads the stored language. Called from an app initializer so the first
   * render already has translations (no flash of raw keys).
   */
  init(): Promise<void> {
    this.initPromise ??= this.load(this.lang());
    return this.initPromise;
  }

  async setLang(lang: Lang): Promise<void> {
    if (lang === this.lang()) return;
    this.storeLang(lang);
    await this.load(lang);
    // Switch only once the dictionary is there, so text never shows raw keys.
    this.lang.set(lang);
    this.applyDocumentAttributes();
  }

  /** Translate a dot-separated key, e.g. t('nav.home'). Returns the key when missing. */
  t(key: string): string {
    const node = this.resolve(key);
    return typeof node === 'string' ? node : key;
  }

  /** Translate a key that contains an array index, e.g. tIdx('faq.items', 0, 'q') */
  tIdx(path: string, index: number, field: string): string {
    return this.t(`${path}.${index}.${field}`);
  }

  /** Translate an entry of a flat string array, e.g. tArr('doctor.specialties', 0) */
  tArr(path: string, index: number): string {
    return this.t(`${path}.${index}`);
  }

  arrayLength(path: string): number {
    const node = this.resolve(path);
    return Array.isArray(node) ? node.length : 0;
  }

  /** Pick the value for the current language from a config entry. */
  pick<T>(values: Localized<T>): T {
    const l = this.lang();
    if (l === 'ar') return values.ar;
    if (l === 'en' && values.en !== undefined) return values.en;
    return values.fr;
  }

  private resolve(path: string): unknown {
    let node: unknown = this.dict();
    for (const p of path.split('.')) {
      if (node && typeof node === 'object' && p in (node as Record<string, unknown>)) {
        node = (node as Record<string, unknown>)[p];
      } else {
        return undefined;
      }
    }
    return node;
  }

  private readStoredLang(): Lang {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored === 'ar' || stored === 'en' ? stored : 'fr';
    } catch {
      return 'fr';
    }
  }

  private storeLang(lang: Lang): void {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* storage unavailable (private mode): language still switches for this visit */
    }
  }

  private async load(lang: Lang): Promise<void> {
    try {
      // Freshness is handled by HTTP revalidation (Cache-Control: no-cache on /i18n/*),
      // so translations stay cacheable instead of being re-downloaded on every visit.
      const data = await firstValueFrom(
        this.http.get<Record<string, unknown>>(`i18n/${lang}.json`)
      );
      this.dict.set(data);
    } catch {
      this.dict.set({});
    } finally {
      this.ready.set(true);
      this.applyDocumentAttributes();
    }
  }

  private applyDocumentAttributes(): void {
    const root = this.document.documentElement;
    root.setAttribute('lang', this.lang());
    root.setAttribute('dir', this.dir());
    const desc = this.t('meta.description');
    if (desc !== 'meta.description') {
      this.document.querySelector('meta[name="description"]')?.setAttribute('content', desc);
    }
  }
}
