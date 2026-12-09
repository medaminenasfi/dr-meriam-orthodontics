import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { LanguageService } from './language.service';
import { flushDictionary, initLanguage, switchLanguage } from '../../../testing/i18n-testing';

describe('LanguageService', () => {
  beforeEach(() => {
    localStorage.removeItem('dr-meriam-lang');
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
  });

  afterEach(() => {
    TestBed.inject(HttpTestingController).verify();
    localStorage.removeItem('dr-meriam-lang');
    document.documentElement.setAttribute('dir', 'ltr');
    document.documentElement.setAttribute('lang', 'fr');
  });

  it('defaults to French and translates nested keys', async () => {
    const lang = await initLanguage();
    expect(lang.lang()).toBe('fr');
    expect(lang.t('nav.home')).toBe('Accueil');
    expect(lang.ready()).toBeTrue();
  });

  it('returns the key itself when a translation is missing', async () => {
    const lang = await initLanguage();
    expect(lang.t('does.not.exist')).toBe('does.not.exist');
    expect(lang.tArr('doctor.specialties', 99)).toBe('doctor.specialties.99');
    expect(lang.arrayLength('nav.home')).toBe(0);
  });

  it('reads arrays and indexed entries', async () => {
    const lang = await initLanguage();
    expect(lang.arrayLength('faq.items')).toBeGreaterThan(0);
    expect(lang.tIdx('faq.items', 0, 'q')).not.toContain('faq.items');
  });

  it('switches to Arabic: RTL document, persisted choice', async () => {
    const lang = await initLanguage();
    await switchLanguage(lang, 'ar');
    expect(lang.isRtl()).toBeTrue();
    expect(document.documentElement.getAttribute('dir')).toBe('rtl');
    expect(document.documentElement.getAttribute('lang')).toBe('ar');
    expect(localStorage.getItem('dr-meriam-lang')).toBe('ar');
    expect(lang.t('nav.home')).toBe('الرئيسية');
  });

  it('restores the stored language on start', async () => {
    localStorage.setItem('dr-meriam-lang', 'en');
    const lang = await initLanguage();
    expect(lang.lang()).toBe('en');
    expect(lang.t('nav.home')).toBe('Home');
  });

  it('keeps working when the dictionary cannot be loaded', async () => {
    const lang = TestBed.inject(LanguageService);
    const ready = lang.init();
    TestBed.inject(HttpTestingController).expectOne('i18n/fr.json').flush('', { status: 500, statusText: 'Error' });
    await ready;
    expect(lang.ready()).toBeTrue();
    expect(lang.t('nav.home')).toBe('nav.home');
  });

  it('loads the initial dictionary only once', async () => {
    const lang = TestBed.inject(LanguageService);
    const first = lang.init();
    const second = lang.init();
    flushDictionary('fr');
    await Promise.all([first, second]);
    expect(first).toBe(second);
  });

  it('picks localized config values with an English fallback to French', async () => {
    const lang = await initLanguage();
    const value = { fr: 'Bonjour', ar: 'مرحبا' };
    expect(lang.pick(value)).toBe('Bonjour');
    await switchLanguage(lang, 'en');
    expect(lang.pick(value)).toBe('Bonjour');
    expect(lang.pick({ ...value, en: 'Hello' })).toBe('Hello');
    await switchLanguage(lang, 'ar');
    expect(lang.pick(value)).toBe('مرحبا');
  });
});
