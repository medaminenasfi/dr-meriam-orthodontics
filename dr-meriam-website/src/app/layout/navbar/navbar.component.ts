import { Component, inject, signal, OnInit, OnDestroy, AfterViewInit } from '@angular/core';
import { LucideMenu, LucideX, LucideCalendar } from '@lucide/angular';
import { LanguageService, Lang } from '../../core/services/language.service';
import { clinicConfig } from '../../core/config/clinic.config';

interface NavLink {
  id: string;
  key: string;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [LucideMenu, LucideX, LucideCalendar],
  template: `
    <header
      class="fixed inset-x-0 top-0 z-50 transition-all duration-300"
      [class]="'fixed inset-x-0 top-0 z-50 transition-all duration-300 ' + (scrolled() ? 'bg-cream/90 backdrop-blur-md shadow-sm shadow-brand-950/5' : 'bg-transparent')"
    >
      <div class="container-site flex h-16 lg:h-20 items-center justify-between gap-4">
        <!-- Brand -->
        <a href="#accueil" class="flex items-center gap-3 shrink-0" [attr.aria-label]="lang.t('nav.home')">
          <span class="flex h-10 w-10 items-center justify-center rounded-full bg-brand-800 font-display text-lg font-semibold text-white">MN</span>
          <span class="hidden sm:flex flex-col leading-tight">
            <span class="font-display text-base font-semibold text-ink">{{ doctorName }}</span>
            <span class="text-[11px] uppercase tracking-wider text-brand-600">{{ brandSubtitle }}</span>
          </span>
        </a>

        <!-- Desktop nav -->
        <nav class="hidden lg:flex items-center gap-1" [attr.aria-label]="lang.t('nav.menu')">
          @for (link of links; track link.id) {
            <a [href]="'#' + link.id" [class]="navLinkClass(link.id)">
              {{ lang.t(link.key) }}
            </a>
          }
        </nav>

        <div class="flex items-center gap-2">
          <!-- Language switch -->
          <div class="flex items-center rounded-full border border-stone-200 bg-white p-1" role="group" [attr.aria-label]="lang.t('nav.language')">
            <button
              type="button"
              (click)="setLang('fr')"
              [class]="langBtnClass('fr')"
              [attr.aria-pressed]="lang.lang() === 'fr'"
            >FR</button>
            <button
              type="button"
              (click)="setLang('ar')"
              [class]="langBtnClass('ar')"
              [attr.aria-pressed]="lang.lang() === 'ar'"
            >عربي</button>
          </div>

          <a href="#rendez-vous" class="btn-primary hidden md:inline-flex !px-5 !py-2.5">
            <svg lucideCalendar [size]="16" aria-hidden="true"></svg>
            <span class="hidden xl:inline">{{ lang.t('nav.appointment') }}</span>
          </a>

          <!-- Mobile toggle -->
          <button
            type="button"
            class="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-200 bg-white text-ink"
            (click)="menuOpen.set(!menuOpen())"
            [attr.aria-expanded]="menuOpen()"
            [attr.aria-label]="menuOpen() ? lang.t('nav.close') : lang.t('nav.menu')"
          >
            @if (menuOpen()) {
              <svg lucideX [size]="20" aria-hidden="true"></svg>
            } @else {
              <svg lucideMenu [size]="20" aria-hidden="true"></svg>
            }
          </button>
        </div>
      </div>

      <!-- Mobile menu -->
      <div
        class="lg:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out"
        [class]="'lg:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out ' + (menuOpen() ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0')"
      >
        <nav class="border-t border-stone-200 bg-cream px-5 pb-6 pt-3" [attr.aria-label]="lang.t('nav.menu')">
          <ul class="flex flex-col gap-1">
            @for (link of links; track link.id) {
              <li>
                <a [href]="'#' + link.id" (click)="menuOpen.set(false)" [class]="mobileLinkClass(link.id)">
                  {{ lang.t(link.key) }}
                </a>
              </li>
            }
            <li class="pt-3">
              <a href="#rendez-vous" (click)="menuOpen.set(false)" class="btn-primary w-full">
                <svg lucideCalendar [size]="18" aria-hidden="true"></svg>
                {{ lang.t('nav.appointment') }}
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  `,
  styles: [],
})
export class NavbarComponent implements OnInit, OnDestroy, AfterViewInit {
  readonly lang = inject(LanguageService);
  readonly clinic = clinicConfig;

  readonly links: NavLink[] = [
    { id: 'accueil', key: 'nav.home' },
    { id: 'docteur', key: 'nav.doctor' },
    { id: 'traitements', key: 'nav.treatments' },
    { id: 'aligneurs', key: 'nav.aligners' },
    { id: 'cabinet', key: 'nav.clinic' },
    { id: 'faq', key: 'nav.faq' },
    { id: 'contact', key: 'nav.contact' },
  ];

  readonly scrolled = signal(false);
  readonly menuOpen = signal(false);
  readonly active = signal('accueil');

  get doctorName(): string {
    return this.lang.lang() === 'ar' ? clinicConfig.doctor.nameAr : clinicConfig.doctor.name;
  }

  get brandSubtitle(): string {
    return this.lang.lang() === 'ar'
      ? clinicConfig.doctor.professionAr
      : clinicConfig.doctor.profession;
  }

  navLinkClass(id: string): string {
    const base = 'rounded-full px-3.5 py-2 text-sm font-medium transition-colors ';
    return this.active() === id
      ? base + 'text-brand-700 bg-brand-100'
      : base + 'text-ink/70 hover:text-brand-800 hover:bg-brand-50';
  }

  mobileLinkClass(id: string): string {
    const base = 'block rounded-xl px-4 py-3 text-base font-medium transition-colors ';
    return this.active() === id
      ? base + 'text-brand-700 bg-brand-50'
      : base + 'text-ink/80';
  }

  langBtnClass(l: Lang): string {
    const base = 'rounded-full px-3 py-1 text-xs font-bold transition-colors ';
    return this.lang.lang() === l
      ? base + 'bg-brand-800 text-white'
      : base + 'text-ink/60';
  }

  private onScroll = () => this.scrolled.set(window.scrollY > 24);
  private observer?: IntersectionObserver;

  setLang(lang: Lang): void {
    void this.lang.setLang(lang);
  }

  ngOnInit(): void {
    window.addEventListener('scroll', this.onScroll, { passive: true });
    this.onScroll();
  }

  ngAfterViewInit(): void {
    this.observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) this.active.set(e.target.id);
        }
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    setTimeout(() => {
      this.links.forEach((l) => {
        const el = document.getElementById(l.id);
        if (el) this.observer?.observe(el);
      });
    }, 800);
  }

  ngOnDestroy(): void {
    window.removeEventListener('scroll', this.onScroll);
    this.observer?.disconnect();
  }
}
