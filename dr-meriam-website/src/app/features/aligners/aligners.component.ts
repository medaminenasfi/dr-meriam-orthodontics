import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideCalendar, LucideDynamicIcon } from '@lucide/angular';
import { LanguageService } from '../../core/services/language.service';
import { clinicConfig } from '../../core/config/clinic.config';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-aligners',
  standalone: true,
  imports: [RouterLink, LucideCalendar, LucideDynamicIcon, RevealDirective],
  template: `
    <section id="aligneurs" class="relative overflow-hidden bg-brand-950 text-brand-50">
      <!-- Ambient background -->
      <div class="pointer-events-none absolute inset-0" aria-hidden="true">
        <div class="absolute -top-40 end-0 h-[420px] w-[420px] animate-drift rounded-full bg-brand-800/40 blur-3xl"></div>
        <div class="absolute -bottom-32 -start-32 h-[380px] w-[380px] animate-drift-alt rounded-full bg-brand-900/50 blur-3xl"></div>
      </div>

      <div class="container-site relative grid items-center gap-10 px-5 py-14 sm:px-8 lg:h-[calc(100svh-5rem)] lg:grid-cols-[0.43fr_0.57fr] lg:gap-14 lg:px-12 lg:py-0">
        <!-- Visual -->
        <div class="order-2 lg:order-1" appReveal="scale">
          <div class="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-3xl shadow-2xl shadow-black/40 ring-1 ring-white/10 sm:max-w-md lg:max-w-none">
            <img
              [src]="clinic.images.clearAligners"
              alt="Aligneurs dentaires transparents"
              class="h-full w-full object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.02]"
              loading="lazy"
              decoding="async"
              width="800"
              height="1000"
            />
            <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-950/25 via-transparent to-transparent" aria-hidden="true"></div>
          </div>
        </div>

        <!-- Content -->
        <div class="order-1 max-w-xl lg:order-2 lg:justify-self-end">
          <p class="animate-fade-up text-xs font-bold uppercase tracking-[0.22em] text-brand-400" style="animation-delay: 60ms">
            {{ lang.t('aligners.label') }}
          </p>
          <h2
            class="mt-4 animate-fade-up font-display text-4xl font-medium leading-[1.12] text-balance sm:text-5xl xl:text-[2.9rem]"
            style="animation-delay: 140ms"
          >
            {{ lang.t('aligners.titleLead') }}
            <span class="text-brand-300">{{ lang.t('aligners.titleAccent') }}</span>
          </h2>
          <p
            class="mt-5 animate-fade-up text-base leading-relaxed text-brand-200/75 sm:text-lg"
            style="animation-delay: 220ms"
          >
            {{ lang.t('aligners.subtitle') }}
          </p>

          <!-- 3 compact benefits -->
          <ul class="mt-9 grid animate-fade-up gap-x-8 gap-y-5 sm:grid-cols-3" style="animation-delay: 300ms">
            @for (b of benefits; track b.text; let i = $index) {
              <li class="flex items-start gap-3">
                <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-800/70 text-brand-300 transition-colors duration-300 hover:bg-brand-700 hover:text-white">
                  <svg [lucideIcon]="b.icon" [size]="16" aria-hidden="true"></svg>
                </span>
                <p class="text-sm leading-snug">
                  <span class="block text-[11px] font-bold uppercase tracking-[0.14em] text-brand-400">{{ b.title }}</span>
                  <span class="mt-0.5 block text-brand-100/85">{{ b.text }}</span>
                </p>
              </li>
            }
          </ul>

          <div class="mt-10 animate-fade-up" style="animation-delay: 380ms">
            <a routerLink="/rendez-vous" class="btn-mint !px-7 !py-3.5 text-[15px]">
              <svg lucideCalendar [size]="18" aria-hidden="true"></svg>
              {{ lang.t('aligners.cta') }}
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
