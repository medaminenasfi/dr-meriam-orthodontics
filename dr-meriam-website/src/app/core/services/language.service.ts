import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { DOCUMENT } from '@angular/common';
import { firstValueFrom } from 'rxjs';

export type Lang = 'fr' | 'ar' | 'en';

const STORAGE_KEY = 'dr-meriam-lang';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly http = inject(HttpClient);
  private readonly document = inject(DOCUMENT);

  readonly lang = signal<Lang>(this.readStoredLang());
  private readonly dict = signal<Record<string, unknown>>({});
  readonly ready = signal(false);

  readonly isRtl = computed(() => this.lang() === 'ar');
  readonly dir = computed(() => (this.isRtl() ? 'rtl' : 'ltr'));

  constructor() {
    void this.load(this.lang());
  }

  async setLang(lang: Lang): Promise<void> {
    if (lang === this.lang()) return;
    this.lang.set(lang);
    this.document.documentElement.setAttribute('lang', lang);
    this.document.documentElement.setAttribute('dir', this.dir());
    localStorage.setItem(STORAGE_KEY, lang);
    await this.load(lang);
    this.updateMeta();
  }

  /** Translate a dot-separated key, e.g. t('nav.home') */
  t(key: string): string {
    const parts = key.split('.');
    let node: unknown = this.dict();
    for (const p of parts) {
      if (node && typeof node === 'object' && p in (node as Record<string, unknown>)) {
        node = (node as Record<string, unknown>)[p];
      } else {
        return key;
      }
    }
    return typeof node === 'string' ? node : key;
  }

  /** Translate a key that contains an array index, e.g. tIdx('faq.items', 0, 'q') */
  tIdx(path: string, index: number, field: string): string {
    return this.t(`${path}.${index}.${field}`);
  }

  /** Translate an entry of a flat string array, e.g. tArr('doctor.specialties', 0) */
  tArr(path: string, index: number): string {
    const node = this.resolve(`${path}.${index}`);
    return typeof node === 'string' ? node : `${path}.${index}`;
  }

  arrayLength(path: string): number {
    const node = this.resolve(path);
    return Array.isArray(node) ? node.length : 0;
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
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === 'ar' || stored === 'en' ? stored : 'fr';
  }

  private async load(lang: Lang): Promise<void> {
    try {
      const data = await firstValueFrom(
        this.http.get<Record<string, unknown>>(`i18n/${lang}.json`)
      );
      this.dict.set(data);
    } catch {
      this.dict.set({});
    } finally {
      this.ready.set(true);
      this.document.documentElement.setAttribute('lang', lang);
      this.document.documentElement.setAttribute('dir', this.dir());
      this.updateMeta();
    }
  }

  private updateMeta(): void {
    const desc =
      this.lang() === 'ar'
        ? 'عيادة تقويم الأسنان للدكتورة مريم ناصفي بحري في قابس. تقويم أسنان الأطفال والكبار، تقويم الفكين والتقويم الشفاف.'
        : this.lang() === 'en'
          ? 'Orthodontic practice of Dr. Meriam Nasfi Bahri in Gabès. Orthodontics for children and adults, dentofacial orthopedics and invisible orthodontics with clear aligners.'
          : 'Cabinet d’orthodontie du Dr. Meriam Nasfi Bahri à Gabès. Orthodontie de l’enfant et de l’adulte, orthopédie dento-faciale et orthodontie invisible.';
    this.document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', desc);
    const title = this.t('meta.title');
    if (title !== 'meta.title') {
      this.document.title = title;
    }
    this.document.documentElement.setAttribute('lang', this.lang());
  }
}
