import { TestBed } from '@angular/core/testing';
import { HttpTestingController } from '@angular/common/http/testing';
import { Lang, LanguageService } from '../app/core/services/language.service';
import fr from '../../public/i18n/fr.json';
import en from '../../public/i18n/en.json';
import ar from '../../public/i18n/ar.json';

export const DICTIONARIES: Record<Lang, unknown> = { fr, en, ar };

/** Answers the pending i18n request with the real translation file. */
export function flushDictionary(lang: Lang): void {
  TestBed.inject(HttpTestingController).expectOne(`i18n/${lang}.json`).flush(DICTIONARIES[lang] as object);
}

/** Initialises LanguageService (French by default) with the real translation files. */
export async function initLanguage(): Promise<LanguageService> {
  const service = TestBed.inject(LanguageService);
  const ready = service.init();
  flushDictionary(service.lang());
  await ready;
  return service;
}

/** Switches language and serves the matching translation file. */
export async function switchLanguage(service: LanguageService, lang: Lang): Promise<void> {
  const done = service.setLang(lang);
  flushDictionary(lang);
  await done;
}
