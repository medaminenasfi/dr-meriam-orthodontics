import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { Title } from '@angular/platform-browser';
import { I18nTitleStrategy } from './i18n-title.strategy';
import { initLanguage, switchLanguage } from '../../../testing/i18n-testing';

describe('I18nTitleStrategy', () => {
  beforeEach(() => {
    localStorage.removeItem('dr-meriam-lang');
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
  });

  afterEach(() => localStorage.removeItem('dr-meriam-lang'));

  it('formats page titles with the doctor name as suffix', async () => {
    await initLanguage();
    const strategy = TestBed.inject(I18nTitleStrategy);
    expect(strategy.format('titles.faq')).toBe('FAQ — Dr. Meriam Nasfi Bahri');
    expect(strategy.format('titles.home')).toBe('Dr. Meriam Nasfi Bahri — Orthodontiste à Gabès');
  });

  it('re-translates the document title when the language changes', async () => {
    const lang = await initLanguage();
    TestBed.inject(I18nTitleStrategy);
    TestBed.flushEffects();
    const title = TestBed.inject(Title);
    expect(title.getTitle()).toBe('Dr. Meriam Nasfi Bahri — Orthodontiste à Gabès');
    await switchLanguage(lang, 'en');
    TestBed.flushEffects();
    expect(title.getTitle()).toBe('Dr. Meriam Nasfi Bahri — Orthodontist in Gabès');
  });
});
