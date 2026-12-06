import { Component, inject } from '@angular/core';
import { LucideMapPin, LucideCalendar, LucideMessageCircle, LucideArrowDown } from '@lucide/angular';
import { LanguageService } from '../../core/services/language.service';
import { WhatsappService } from '../../core/services/whatsapp.service';
import { clinicConfig } from '../../core/config/clinic.config';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [LucideMapPin, LucideCalendar, LucideMessageCircle, LucideArrowDown],
  template: `
    <section id="accueil" class="relative overflow-hidden pt-28 lg:pt-36 pb-16 lg:pb-24">
      <!-- Decorative background -->
      <div class="pointer-events-none absolute inset-0" aria-hidden="true">
        <div class="absolute -top-32 -end-32 h-[480px] w-[480px] rounded-full bg-brand-100/60 blur-3xl"></div>
        <div class="absolute top-1/2 -start-40 h-[380px] w-[380px] rounded-full bg-brand-50 blur-3xl"></div>
      </div>

      <div class="container-site relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <!-- Copy -->
        <div class="order-2 lg:order-1">
          <span
            class="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-700 backdrop-blur animate-fade-up"
          >
            <svg lucideMapPin [size]="14" aria-hidden="true"></svg>
            {{ lang.t('hero.badge') }}
          </span>

          <h1
            class="mt-6 font-display text-4xl sm:text-5xl xl:text-6xl font-medium leading-[1.08] text-ink text-balance animate-fade-up"
            style="animation-delay: 80ms"
          >
            {{ lang.t('hero.title') }}
          </h1>

          <p
            class="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-ink/65 animate-fade-up"
            style="animation-delay: 160ms"
          >
            {{ lang.t('hero.subtitle') }}
          </p>

          <div class="mt-8 flex flex-wrap items-center gap-3 animate-fade-up" style="animation-delay: 240ms">
            <a href="#rendez-vous" class="btn-primary">
              <svg lucideCalendar [size]="18" aria-hidden="true"></svg>
              {{ lang.t('hero.ctaAppointment') }}
            </a>
            <button type="button" (click)="whatsapp.openChat()" class="btn-whatsapp">
              <svg lucideMessageCircle [size]="18" aria-hidden="true"></svg>
              {{ lang.t('hero.ctaWhatsapp') }}
            </button>
          </div>

          <div class="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink/55 animate-fade-up" style="animation-delay: 320ms">
            <span class="inline-flex items-center gap-1.5">
              <svg lucideMapPin [size]="15" class="text-brand-600" aria-hidden="true"></svg>
              {{ lang.t('hero.location') }}
            </span>
            <span class="hidden sm:inline text-stone-300">•</span>
            <span>{{ lang.t('hero.qualification') }}</span>
          </div>
        </div>

        <!-- Portrait -->
        <div class="order-1 lg:order-2 relative animate-fade-up" style="animation-delay: 200ms">
          <div class="relative mx-auto max-w-md lg:max-w-none">
            <div class="absolute -inset-4 rounded-[2.5rem] bg-brand-200/50 rotate-3" aria-hidden="true"></div>
            <div class="relative overflow-hidden rounded-[2rem] shadow-2xl shadow-brand-950/15 aspect-[4/5]">
              <img
                [src]="clinic.doctor.portrait"
                [alt]="clinic.doctor.portraitAlt"
                class="h-full w-full object-cover object-top"
                width="600"
                height="750"
                fetchpriority="high"
              />
            </div>
            <div class="absolute -bottom-6 -start-4 sm:-start-8 rounded-2xl bg-white/95 backdrop-blur px-5 py-4 shadow-xl shadow-brand-950/10">
              <p class="font-display text-lg font-semibold text-brand-900">{{ doctorName }}</p>
              <p class="text-xs uppercase tracking-wider text-brand-600">{{ profession }}</p>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#docteur"
        class="absolute bottom-6 start-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-1 text-xs text-ink/40 hover:text-brand-700 transition-colors"
        [attr.aria-label]="lang.t('hero.scroll')"
      >
        <span>{{ lang.t('hero.scroll') }}</span>
        <svg lucideArrowDown [size]="16" aria-hidden="true" class="animate-bounce"></svg>
      </a>
    </section>
  `,
})
export class HeroComponent {
  readonly lang = inject(LanguageService);
  readonly whatsapp = inject(WhatsappService);
  readonly clinic = clinicConfig;

  get doctorName(): string {
    return this.lang.lang() === 'ar' ? clinicConfig.doctor.nameAr : clinicConfig.doctor.name;
  }

  get profession(): string {
    return this.lang.lang() === 'ar' ? clinicConfig.doctor.professionAr : clinicConfig.doctor.profession;
  }
}
