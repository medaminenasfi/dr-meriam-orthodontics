import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideMapPin, LucideCalendar, LucideMessageCircle, LucideArrowDown } from '@lucide/angular';
import { LanguageService } from '../../core/services/language.service';
import { WhatsappService } from '../../core/services/whatsapp.service';
import { clinicConfig } from '../../core/config/clinic.config';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink, LucideMapPin, LucideCalendar, LucideMessageCircle, LucideArrowDown],
  template: `
    <section
      id="accueil"
      class="relative flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden pt-16 lg:h-svh lg:min-h-0 lg:pt-20"
    >
      <!-- Animated ambient background -->
      <div class="pointer-events-none absolute inset-0" aria-hidden="true">
        <div class="absolute -top-40 -end-40 h-[560px] w-[560px] animate-drift rounded-full bg-brand-100/70 blur-3xl"></div>
        <div class="absolute top-1/3 -start-48 h-[480px] w-[480px] animate-drift-alt rounded-full bg-brand-50 blur-3xl"></div>
        <div class="absolute bottom-[-20%] end-[30%] h-[420px] w-[420px] animate-drift rounded-full bg-brand-200/40 blur-3xl" style="animation-delay: -8s"></div>
      </div>

      <div class="container-site relative grid flex-1 items-stretch gap-10 px-5 pb-12 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-12 lg:pb-6">
        <!-- Copy -->
        <div class="flex min-w-0 flex-col justify-center py-6 lg:py-0">
          <span
            class="inline-flex w-fit animate-fade-up items-center gap-2 rounded-full border border-brand-200 bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-700 backdrop-blur"
          >
            <svg lucideMapPin [size]="14" aria-hidden="true"></svg>
            {{ lang.t('hero.badge') }}
          </span>

          <h1
            class="mt-5 animate-fade-up font-display text-[2.5rem] font-medium leading-[1.1] text-ink text-balance sm:text-6xl xl:text-[4rem]"
            style="animation-delay: 80ms"
          >
            {{ lang.t('hero.title') }}
          </h1>

          <p
            class="mt-5 max-w-xl animate-fade-up text-base leading-relaxed text-ink/65 sm:text-lg"
            style="animation-delay: 160ms"
          >
            {{ lang.t('hero.subtitle') }}
          </p>

          <div class="mt-7 flex animate-fade-up flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center" style="animation-delay: 240ms">
            <a routerLink="/rendez-vous" class="btn-primary w-full justify-center sm:w-auto">
              <svg lucideCalendar [size]="18" aria-hidden="true"></svg>
              {{ lang.t('hero.ctaAppointment') }}
            </a>
            <button type="button" (click)="whatsapp.openChat()" class="btn-whatsapp w-full justify-center sm:w-auto">
              <svg lucideMessageCircle [size]="18" aria-hidden="true"></svg>
              {{ lang.t('hero.ctaWhatsapp') }}
            </button>
          </div>

          <div class="mt-6 flex animate-fade-up flex-wrap items-center gap-x-6 gap-y-2 border-t border-stone-200/80 pt-4 text-sm text-ink/55" style="animation-delay: 320ms">
            <span class="inline-flex items-center gap-1.5">
              <svg lucideMapPin [size]="15" class="text-brand-600" aria-hidden="true"></svg>
              {{ lang.t('hero.location') }}
            </span>
            <span class="hidden text-stone-300 sm:inline" aria-hidden="true">•</span>
            <span>{{ lang.t('hero.qualification') }}</span>
          </div>
        </div>

        <!-- Photograph : full-height editorial panel -->
        <figure class="relative order-2 m-0 min-h-[280px] min-w-0 sm:min-h-[340px] lg:order-none lg:min-h-0">
          <div class="absolute inset-0 animate-scale-in overflow-hidden rounded-[2rem] shadow-2xl shadow-brand-950/20 ring-1 ring-brand-950/5" style="animation-delay: 250ms">
            <img
              [src]="clinic.images.reception"
              alt="Cabinet d'orthodontie du Dr. Meriam Nasfi Bahri à Gabès"
              class="h-full w-full object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.03]"
              width="680"
              height="1020"
              fetchpriority="high"
              decoding="async"
            />
            <div class="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-brand-950/45 via-brand-950/10 to-transparent" aria-hidden="true"></div>
          </div>

          <figcaption class="absolute bottom-5 start-5 z-10 max-w-[85%] animate-float rounded-2xl bg-white/95 px-5 py-3.5 shadow-xl shadow-brand-950/10 backdrop-blur" style="animation-delay: 1.3s">
            <p class="font-display text-base font-semibold leading-tight text-brand-900">{{ doctorName }}</p>
            <p class="text-[11px] font-semibold uppercase tracking-wider text-brand-600">{{ profession }}</p>
          </figcaption>
        </figure>
      </div>

      <a
        href="#docteur"
        class="absolute bottom-5 start-1/2 hidden -translate-x-1/2 animate-fade-in flex-col items-center gap-1 text-xs text-ink/40 transition-colors hover:text-brand-700 lg:flex"
        style="animation-delay: 600ms"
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
