import { Component, inject, signal, OnInit, OnDestroy, AfterViewInit, HostListener, ElementRef, viewChild } from '@angular/core';
import { Router, RouterLink, NavigationEnd } from '@angular/router';
import { filter, Subscription } from 'rxjs';
import { LucideMenu, LucideX, LucideCalendar, LucideChevronDown, LucideCheck } from '@lucide/angular';
import { LanguageService, Lang } from '../../core/services/language.service';
import { clinicConfig } from '../../core/config/clinic.config';

interface NavLink {
  id: string;
  key: string;
  commands: string[];
  fragment?: string;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, LucideMenu, LucideX, LucideCalendar, LucideChevronDown, LucideCheck],
  template: `
    <header
      [class]="'fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md transition-all duration-300 animate-fade-down ' + (scrolled() ? 'border-stone-200/70 bg-cream/95 shadow-lg shadow-brand-950/5' : 'border-transparent bg-cream/80')"
    >
      <div class="container-site flex h-16 items-center justify-between gap-3 xl:h-20">
        <!-- Brand -->
        <a routerLink="/" class="flex min-w-0 items-center gap-3" [attr.aria-label]="lang.t('nav.home')">
          <img src="images/logo.png" alt="Dr. Meriam Nasfi Bahri" class="h-11 w-auto shrink-0" width="48" height="48" decoding="async" />
        </a>

        <!-- Desktop nav -->
        <nav class="hidden min-w-0 items-center gap-0.5 xl:flex" [attr.aria-label]="lang.t('nav.menu')">
          @for (link of links; track link.id) {
            <a [routerLink]="link.commands" [fragment]="link.fragment" [class]="navLinkClass(link.id)" [attr.aria-current]="active() === link.id ? 'true' : null">
              {{ lang.t(link.key) }}
            </a>
          }
        </nav>

        <div class="flex shrink-0 items-center gap-2 sm:gap-3">
          <!-- Language dropdown -->
          <div class="relative" #langDd>
            <button
              type="button"
              (click)="langMenuOpen.set(!langMenuOpen())"
              [attr.aria-expanded]="langMenuOpen()"
              [attr.aria-haspopup]="true"
              [attr.aria-label]="lang.t('nav.language')"
              class="inline-flex items-center gap-1.5 rounded-full border border-stone-200/80 bg-white/90 px-2.5 py-1.5 shadow-sm transition-all duration-200 hover:bg-brand-50"
            >
              @switch (lang.lang()) {
                @case ('fr') {
                  <svg viewBox="0 0 3 2" class="h-3 w-4 rounded-[2px]" aria-hidden="true"><rect width="1" height="2" fill="#0055A4"/><rect x="1" width="1" height="2" fill="#ffffff"/><rect x="2" width="1" height="2" fill="#EF4135"/></svg>
                }
                @case ('ar') {
                  <svg viewBox="0 0 3 2" class="h-3 w-4 rounded-[2px]" aria-hidden="true"><rect width="3" height="2" fill="#006C35"/><rect width="0.8" height="2" fill="#FFFFFF"/><rect x="1.05" y="0.5" width="1.75" height="0.34" rx="0.17" fill="#FFFFFF"/><rect x="1.05" y="1.0" width="1.35" height="0.34" rx="0.17" fill="#FFFFFF"/><polygon points="1.2,1.62 2.7,1.05 2.78,1.22 1.3,1.8" fill="#FFFFFF"/><rect x="1.15" y="1.5" width="0.55" height="0.16" rx="0.08" transform="rotate(-28 1.42 1.58)" fill="#FFFFFF"/></svg>
                }
                @default {
                  <svg viewBox="0 0 60 30" class="h-3 w-4 rounded-[2px]" aria-hidden="true">
                    <rect width="60" height="30" fill="#012169"/>
                    <path d="M0,0 L60,30 M60,0 L0,30" stroke="#ffffff" stroke-width="10"/>
                    <path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" stroke-width="4"/>
                    <path d="M30,0 V30 M0,15 H60" stroke="#ffffff" stroke-width="14"/>
                    <path d="M30,0 V30 M0,15 H60" stroke="#C8102E" stroke-width="8"/>
                  </svg>
                }
              }
              <span class="text-[11px] font-bold uppercase">{{ lang.lang() }}</span>
              <svg lucideChevronDown [size]="12" aria-hidden="true" class="text-ink/50 transition-transform duration-200" [class.rotate-180]="langMenuOpen()"></svg>
            </button>

            @if (langMenuOpen()) {
              <div class="absolute end-0 top-full z-50 mt-2 w-44 animate-fade-down rounded-2xl border border-stone-200/80 bg-white p-1.5 shadow-xl shadow-brand-950/10">
                @for (l of langs; track l) {
                  <button
                    type="button"
                    (click)="setLang(l)"
                    [attr.aria-pressed]="lang.lang() === l"
                    [class]="'flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm transition-colors ' + (lang.lang() === l ? 'bg-brand-50 font-semibold text-brand-800' : 'text-ink/70 hover:bg-stone-50 hover:text-ink')"
                  >
                    @switch (l) {
                      @case ('fr') {
                        <svg viewBox="0 0 3 2" class="h-3 w-4 shrink-0 rounded-[2px]" aria-hidden="true"><rect width="1" height="2" fill="#0055A4"/><rect x="1" width="1" height="2" fill="#ffffff"/><rect x="2" width="1" height="2" fill="#EF4135"/></svg>
                      }
                      @case ('ar') {
                        <svg viewBox="0 0 3 2" class="h-3 w-4 shrink-0 rounded-[2px]" aria-hidden="true"><rect width="3" height="2" fill="#006C35"/><rect width="0.8" height="2" fill="#FFFFFF"/><rect x="1.05" y="0.5" width="1.75" height="0.34" rx="0.17" fill="#FFFFFF"/><rect x="1.05" y="1.0" width="1.35" height="0.34" rx="0.17" fill="#FFFFFF"/><polygon points="1.2,1.62 2.7,1.05 2.78,1.22 1.3,1.8" fill="#FFFFFF"/><rect x="1.15" y="1.5" width="0.55" height="0.16" rx="0.08" transform="rotate(-28 1.42 1.58)" fill="#FFFFFF"/></svg>
                      }
                      @default {
                        <svg viewBox="0 0 60 30" class="h-3 w-4 shrink-0 rounded-[2px]" aria-hidden="true">
                          <rect width="60" height="30" fill="#012169"/>
                          <path d="M0,0 L60,30 M60,0 L0,30" stroke="#ffffff" stroke-width="10"/>
                          <path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" stroke-width="4"/>
                          <path d="M30,0 V30 M0,15 H60" stroke="#ffffff" stroke-width="14"/>
                          <path d="M30,0 V30 M0,15 H60" stroke="#C8102E" stroke-width="8"/>
                        </svg>
                      }
                    }
                    <span class="flex-1 text-start">{{ langNames[l] }}</span>
                    @if (lang.lang() === l) {
                      <svg lucideCheck [size]="14" aria-hidden="true" class="text-brand-600"></svg>
                    }
                  </button>
                }
              </div>
            }
          </div>

          <a routerLink="/rendez-vous" class="btn-primary hidden !px-4 !py-2.5 md:inline-flex xl:!px-5">
            <svg lucideCalendar [size]="16" aria-hidden="true" class="shrink-0"></svg>
            <span class="hidden lg:inline">{{ lang.t('nav.appointment') }}</span>
          </a>

          <!-- Mobile toggle -->
          <button
            type="button"
            class="xl:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-stone-200 bg-white text-ink shadow-sm transition-colors hover:bg-brand-50"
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
        [class]="'xl:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out ' + (menuOpen() ? 'max-h-[560px] opacity-100' : 'max-h-0 opacity-0')"
      >
        <nav class="border-t border-stone-200/80 bg-cream px-5 pb-6 pt-3" [attr.aria-label]="lang.t('nav.menu')">
          <ul class="flex flex-col gap-1">
            @for (link of links; track link.id) {
              <li>
                <a [routerLink]="link.commands" [fragment]="link.fragment" (click)="menuOpen.set(false)" [class]="mobileLinkClass(link.id)">
                  {{ lang.t(link.key) }}
                </a>
              </li>
            }
            <li class="pt-3">
              <a routerLink="/rendez-vous" (click)="menuOpen.set(false)" class="btn-primary w-full">
                <svg lucideCalendar [size]="18" aria-hidden="true"></svg>
                {{ lang.t('nav.appointment') }}
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <!-- Scroll progress -->
      <div
        class="absolute inset-x-0 bottom-0 h-0.5 bg-brand-600/70 transition-[width] duration-150 ease-out"
        [style.width.%]="progress() * 100"
        aria-hidden="true"
      ></div>
    </header>
  `,
  styles: [],
})
export class NavbarComponent implements OnInit, OnDestroy, AfterViewInit {
  readonly lang = inject(LanguageService);
  private readonly router = inject(Router);
  private routerSub?: Subscription;
  readonly clinic = clinicConfig;
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private desktopMq?: MediaQueryList;
  private readonly onDesktopChange = () => {
    if (this.desktopMq?.matches) this.menuOpen.set(false);
  };

  readonly links: NavLink[] = [
    { id: 'accueil', key: 'nav.home', commands: ['/'] },
    { id: 'docteur', key: 'nav.doctor', commands: ['/'], fragment: 'docteur' },
    { id: 'resultats', key: 'nav.results', commands: ['/resultats'] },
    { id: 'traitements', key: 'nav.treatments', commands: ['/traitements'] },
    { id: 'aligneurs', key: 'nav.aligners', commands: ['/aligneurs'] },
    { id: 'cabinet', key: 'nav.clinic', commands: ['/cabinet'] },
    { id: 'contact', key: 'nav.contact', commands: ['/contact'] },
    { id: 'faq', key: 'nav.faq', commands: ['/'], fragment: 'faq' },
  ];

  readonly langs: Lang[] = ['fr', 'ar', 'en'];
  readonly langNames: Record<Lang, string> = { fr: 'Français', ar: 'العربية', en: 'English' };
  private readonly langDd = viewChild<ElementRef<HTMLElement>>('langDd');

  readonly scrolled = signal(false);
  readonly progress = signal(0);
  readonly menuOpen = signal(false);
  readonly langMenuOpen = signal(false);
  readonly active = signal('accueil');

  navLinkClass(id: string): string {
    const base =
      'whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-medium transition-all duration-200 xl:px-3 xl:text-[13px] ';
    return this.active() === id
      ? base + 'bg-brand-800 text-white shadow-sm shadow-brand-900/20'
      : base + 'text-ink/65 hover:bg-brand-50 hover:text-brand-800';
  }

  mobileLinkClass(id: string): string {
    const base = 'block rounded-xl px-4 py-3 text-[15px] font-medium transition-colors ';
    return this.active() === id
      ? base + 'bg-brand-800 text-white'
      : base + 'text-ink/80 hover:bg-brand-50';
  }

  private onScroll = () => {
    this.scrolled.set(window.scrollY > 24);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    this.progress.set(max > 0 ? Math.min(1, window.scrollY / max) : 0);
  };
  private observer?: IntersectionObserver;

  setLang(lang: Lang): void {
    void this.lang.setLang(lang);
    this.menuOpen.set(false);
    this.langMenuOpen.set(false);
  }

  ngOnInit(): void {
    window.addEventListener('scroll', this.onScroll, { passive: true });
    this.desktopMq = window.matchMedia('(min-width: 1280px)');
    this.desktopMq.addEventListener('change', this.onDesktopChange);
    this.onScroll();
    this.routerSub = this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => {
        const url = e.urlAfterRedirects;
        if (url.startsWith('/resultats')) this.active.set('resultats');
        else if (url.startsWith('/aligneurs')) this.active.set('aligneurs');
        else if (url.startsWith('/contact')) this.active.set('contact');
        else if (url.startsWith('/cabinet')) this.active.set('cabinet');
        else if (url.startsWith('/traitements')) this.active.set('traitements');
        else if (url === '/') {
          this.active.set('accueil');
          this.setupObserver();
        }
      });
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.menuOpen.set(false);
    this.langMenuOpen.set(false);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as Node;
    if (this.menuOpen() && !this.host.nativeElement.contains(target)) {
      this.menuOpen.set(false);
    }
    const dd = this.langDd()?.nativeElement;
    if (this.langMenuOpen() && dd && !dd.contains(target)) {
      this.langMenuOpen.set(false);
    }
  }

  private setupObserver(): void {
    this.observer?.disconnect();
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
    }, 400);
  }

  ngAfterViewInit(): void {
    this.setupObserver();
  }

  ngOnDestroy(): void {
    window.removeEventListener('scroll', this.onScroll);
    this.desktopMq?.removeEventListener('change', this.onDesktopChange);
    this.observer?.disconnect();
    this.routerSub?.unsubscribe();
  }
}
