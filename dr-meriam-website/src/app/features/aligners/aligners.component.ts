import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideCalendar, LucideDynamicIcon, LucideSparkles } from '@lucide/angular';
import { LanguageService } from '../../core/services/language.service';
import { clinicConfig } from '../../core/config/clinic.config';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-aligners',
  standalone: true,
  imports: [RouterLink, LucideCalendar, LucideDynamicIcon, LucideSparkles, RevealDirective],
  template: `
    <section id="aligneurs" class="relative overflow-hidden section-padding bg-cream">
      <!-- Ambient background -->
      <div class="pointer-events-none absolute inset-0" aria-hidden="true">
        <div class="absolute -top-32 end-0 h-96 w-96 animate-drift rounded-full bg-brand-200/50 blur-3xl"></div>
        <div class="absolute -bottom-40 -start-40 h-96 w-96 animate-drift-alt rounded-full bg-brand-100 blur-3xl"></div>
      </div>

      <div class="container-site relative grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
        <!-- Visual -->
        <div class="order-2 lg:order-1" appReveal="scale">
          <div class="relative mx-auto w-full max-w-md lg:max-w-none">
            <div class="absolute -inset-3 rounded-[2.25rem] bg-gradient-to-br from-brand-300/40 via-brand-200/20 to-transparent" aria-hidden="true"></div>
            <div class="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl shadow-brand-950/15 ring-1 ring-stone-900/10">
              <img
                [src]="clinic.images.clearAligners"
                alt="Aligneurs dentaires transparents"
                class="h-full w-full object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.02]"
                loading="lazy"
                decoding="async"
                width="800"
                height="1000"
              />
              <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-950/20 via-transparent to-transparent" aria-hidden="true"></div>
            </div>

            <!-- Floating badge -->
            <div class="absolute -bottom-5 start-5 flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3 shadow-xl shadow-brand-950/10 ring-1 ring-stone-200/70 sm:-bottom-6 sm:start-8">
              <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-brand-900 text-brand-200 shadow-md shadow-brand-950/20 ring-1 ring-white/10">
                <svg lucideSparkles [size]="17" aria-hidden="true"></svg>
              </span>
              <div class="leading-tight">
                <p class="text-[13px] font-bold text-stone-900">{{ lang.t('aligners.label') }}</p>
                <p class="text-[11px] font-medium text-stone-500">{{ lang.t('aligners.badgeSub') }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Content -->
        <div class="order-1 lg:order-2">
          <p class="animate-fade-up text-xs font-bold uppercase tracking-[0.22em] text-brand-600" style="animation-delay: 60ms">
            {{ lang.t('aligners.label') }}
          </p>
          <h2
            class="mt-4 animate-fade-up font-display text-4xl font-medium leading-[1.12] text-stone-900 text-balance sm:text-5xl xl:text-[2.9rem]"
            style="animation-delay: 140ms"
          >
            {{ lang.t('aligners.titleLead') }}
            <span class="text-brand-600">{{ lang.t('aligners.titleAccent') }}</span>
          </h2>
          <p
            class="mt-5 animate-fade-up text-base leading-relaxed text-stone-600 sm:text-lg"
            style="animation-delay: 220ms"
          >
            {{ lang.t('aligners.subtitle') }}
          </p>

          <!-- Benefits -->
          <ul class="mt-9 space-y-4 animate-fade-up" style="animation-delay: 300ms">
            @for (b of benefits; track b.text; let i = $index) {
              <li class="group flex items-start gap-4 rounded-2xl bg-white p-4 ring-1 ring-stone-200/70 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-950/10">
                <span class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-700 via-brand-800 to-brand-950 text-brand-200 shadow-lg shadow-brand-950/25 ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-105 group-hover:from-brand-600 group-hover:to-brand-900">
                  <svg [lucideIcon]="b.icon" [size]="18" aria-hidden="true"></svg>
                </span>
                <div class="pt-0.5">
                  <p class="text-sm font-bold text-stone-900">{{ b.title }}</p>
                  <p class="mt-0.5 text-sm leading-snug text-stone-600">{{ b.text }}</p>
                </div>
              </li>
            }
          </ul>

          <div class="mt-9 flex animate-fade-up flex-wrap items-center gap-4" style="animation-delay: 380ms">
            <a routerLink="/rendez-vous" class="btn-mint !px-7 !py-3.5 text-[15px]">
              <svg lucideCalendar [size]="18" aria-hidden="true"></svg>
              {{ lang.t('aligners.cta') }}
            </a>
            <a routerLink="/resultats" class="group inline-flex items-center gap-2 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-900">
              {{ lang.t('nav.results') }}
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="transition-transform duration-300 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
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
