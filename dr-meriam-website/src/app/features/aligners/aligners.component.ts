import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowRight, LucideCalendar, LucideDynamicIcon, LucideSparkles } from '@lucide/angular';
import { LanguageService } from '../../core/services/language.service';
import { clinicConfig } from '../../core/config/clinic.config';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SpotlightDirective } from '../../shared/directives/spotlight.directive';
import { AmbientComponent } from '../../shared/components/ambient.component';

@Component({
  selector: 'app-aligners',
  standalone: true,
  imports: [RouterLink, LucideArrowRight, LucideCalendar, LucideDynamicIcon, LucideSparkles, RevealDirective, SpotlightDirective, AmbientComponent],
  template: `
    <section id="aligneurs" class="section-padding grain relative isolate overflow-hidden bg-cream">
      <app-ambient />

      <div class="container-site relative grid items-center gap-16 lg:grid-cols-12 lg:gap-12 xl:gap-20">
        <!-- Visual -->
        <div class="relative order-2 mx-auto w-full max-w-md pb-8 lg:order-1 lg:col-span-5 lg:max-w-none lg:pb-0">
          <div class="pointer-events-none absolute -inset-6 -z-10 sm:-inset-10" aria-hidden="true">
            <svg class="h-full w-full animate-spin-slow text-brand-300" viewBox="0 0 400 500" fill="none">
              <ellipse cx="200" cy="250" rx="196" ry="246" stroke="currentColor" stroke-width="1" stroke-dasharray="2 8" />
            </svg>
          </div>
          <div class="dot-grid pointer-events-none absolute -bottom-6 -end-6 -z-10 h-40 w-40 rounded-3xl opacity-70" aria-hidden="true"></div>

          <div class="relative aspect-[4/5] overflow-hidden rounded-b-[2rem] rounded-t-[999px] bg-brand-100 shadow-[0_40px_80px_-30px_rgb(14_32_29/0.45)]" appReveal="clip">
            <img
              [src]="clinic.images.clearAligners"
              [alt]="lang.t('alts.aligners')"
              class="parallax h-full w-full object-cover object-top"
              loading="lazy"
              decoding="async"
              width="800"
              height="1000"
            />
            <div class="absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/30" aria-hidden="true"></div>
          </div>

          <!-- Floating badge -->
          <div class="absolute inset-x-0 -bottom-2 flex justify-center sm:inset-x-auto sm:-start-6 sm:bottom-10" appReveal="blur" [attr.data-reveal-delay]="'500ms'">
            <div class="flex items-center gap-3 rounded-2xl border border-white/60 bg-white/90 px-4 py-3 shadow-2xl shadow-brand-950/15 backdrop-blur-xl">
              <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-brand-900 text-brand-100 shadow-md shadow-brand-950/20" aria-hidden="true">
                <svg lucideSparkles [size]="18"></svg>
              </span>
              <div class="leading-tight">
                <p class="text-[13px] font-bold text-ink">{{ lang.t('aligners.label') }}</p>
                <p class="text-xs font-medium text-ink/65">{{ lang.t('aligners.badgeSub') }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Content -->
        <div class="order-1 min-w-0 lg:order-2 lg:col-span-7">
          <div appReveal>
            <span class="section-label">
              <span class="reveal-line h-px w-8 bg-brand-600" aria-hidden="true"></span>
              {{ lang.t('aligners.label') }}
            </span>
            <h2 class="page-title mt-5 text-balance tracking-[-0.01em]">
              @for (w of leadWords; track $index) {
                <span class="word-mask"><span class="word-in" [style.--i]="$index">{{ w }}</span></span>{{ ' ' }}
              }
              @for (w of accentWords; track $index) {
                <span class="word-mask"><span class="word-in text-brand-700" [style.--i]="leadWords.length + $index">{{ w }}</span></span>{{ ' ' }}
              }
            </h2>
          </div>
          <p class="mt-6 max-w-xl text-base leading-relaxed text-ink/70 sm:text-lg" appReveal="blur" [attr.data-reveal-delay]="'250ms'">
            {{ lang.t('aligners.subtitle') }}
          </p>

          <!-- Benefits -->
          <ul class="mt-10 grid gap-4 sm:grid-cols-3">
            @for (b of benefits; track b.text; let i = $index) {
              <li
                appSpotlight
                appReveal
                [attr.data-reveal-delay]="(300 + i * 110) + 'ms'"
                class="group relative flex flex-col gap-5 overflow-hidden rounded-[1.75rem] bg-white p-5 ring-1 ring-stone-200/70 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand-950/10"
              >
                <div class="flex items-center justify-between">
                  <span class="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-700 to-brand-950 text-brand-100 shadow-lg shadow-brand-950/20 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" aria-hidden="true">
                    <svg [lucideIcon]="b.icon" [size]="19"></svg>
                  </span>
                  <span class="font-display text-2xl font-medium text-brand-500" aria-hidden="true">{{ '0' + (i + 1) }}</span>
                </div>
                <div>
                  <p class="font-display text-lg font-semibold text-ink">{{ b.title }}</p>
                  <p class="mt-1 text-sm leading-snug text-ink/70">{{ b.text }}</p>
                </div>
              </li>
            }
          </ul>

          <div class="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center" appReveal [attr.data-reveal-delay]="'500ms'">
            <a routerLink="/rendez-vous" class="btn-primary btn-shine group w-full justify-center !py-3.5 !pe-3 !ps-6 sm:w-auto">
              <svg lucideCalendar [size]="18" aria-hidden="true"></svg>
              {{ lang.t('aligners.cta') }}
              <span class="ms-1 flex h-8 w-8 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" aria-hidden="true">
                <svg lucideArrowRight [size]="16"></svg>
              </span>
            </a>
            <a routerLink="/resultats" class="group inline-flex items-center justify-center gap-2 px-2 py-2 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-900">
              {{ lang.t('nav.results') }}
              <svg lucideArrowRight [size]="16" class="transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" aria-hidden="true"></svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class AlignersComponent {
  readonly lang = inject(LanguageService);
  readonly clinic = clinicConfig;

  get leadWords(): string[] {
    return this.lang.t('aligners.titleLead').split(/\s+/).filter(Boolean);
  }

  get accentWords(): string[] {
    return this.lang.t('aligners.titleAccent').split(/\s+/).filter(Boolean);
  }

  private readonly benefitIcons = ['eye', 'repeat', 'ruler'];

  get benefits(): { title: string; text: string; icon: string }[] {
    const n = Math.min(
      this.lang.arrayLength('aligners.benefitTitles'),
      this.lang.arrayLength('aligners.benefits')
    );
    return Array.from({ length: n }, (_, i) => ({
      title: this.lang.tArr('aligners.benefitTitles', i),
      text: this.lang.tArr('aligners.benefits', i),
      icon: this.benefitIcons[i] ?? 'sparkles',
    }));
  }
}
