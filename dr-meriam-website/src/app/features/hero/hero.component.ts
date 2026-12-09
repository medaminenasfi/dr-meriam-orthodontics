import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  LucideMapPin,
  LucideCalendar,
  LucideMessageCircle,
  LucideArrowRight,
  LucideGraduationCap,
} from '@lucide/angular';
import { LanguageService } from '../../core/services/language.service';
import { WhatsappService } from '../../core/services/whatsapp.service';
import { clinicConfig } from '../../core/config/clinic.config';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink, LucideMapPin, LucideCalendar, LucideMessageCircle, LucideArrowRight, LucideGraduationCap],
  template: `
    <section id="accueil" class="grain relative isolate overflow-hidden bg-cream pt-24 lg:flex lg:min-h-svh lg:items-center lg:pt-24 xl:pt-28">
      <!-- Ambient background -->
      <div class="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div class="absolute -top-48 end-[-10%] h-[640px] w-[640px] animate-drift rounded-full bg-brand-200/45 blur-3xl"></div>
        <div class="absolute bottom-[-25%] start-[-15%] h-[560px] w-[560px] animate-drift-alt rounded-full bg-brand-100/80 blur-3xl"></div>
        <div
          class="absolute inset-0 opacity-[0.35] [background-image:linear-gradient(to_right,rgb(58_107_96/0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgb(58_107_96/0.08)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_70%_60%_at_60%_40%,black,transparent)]"
        ></div>
      </div>

      <div class="container-site relative grid w-full items-center gap-14 px-5 pb-16 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:pb-20">
        <!-- Copy -->
        <div class="min-w-0 lg:col-span-7 xl:col-span-6">
          <span
            class="inline-flex w-fit animate-fade-up items-center gap-2.5 rounded-full border border-brand-200/80 bg-white/70 py-1.5 pe-4 ps-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-700 shadow-sm shadow-brand-950/5 backdrop-blur"
          >
            <span class="relative flex h-5 w-5 items-center justify-center rounded-full bg-brand-800 text-white" aria-hidden="true">
              <span class="absolute inset-0 animate-ping rounded-full bg-brand-500/40"></span>
              <svg lucideMapPin [size]="11"></svg>
            </span>
            {{ lang.t('hero.badge') }}
          </span>

          <h1 class="mt-7 font-display text-[2.6rem] font-medium leading-[1.04] tracking-[-0.02em] text-ink sm:text-6xl xl:text-[4.6rem]">
            @for (word of words(); track $index; let last = $last) {
              @if (last) {
                <span class="relative inline-block whitespace-nowrap">
                  <span class="word-mask"><span class="word text-brand-700" [style.--i]="$index">{{ word }}</span></span>
                  <svg
                    class="pointer-events-none absolute -bottom-2 start-0 h-3 w-full text-brand-300 sm:-bottom-3 sm:h-4"
                    viewBox="0 0 200 12"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      class="draw-path"
                      pathLength="1"
                      d="M2 9C40 3 92 1.5 198 6"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="4"
                      stroke-linecap="round"
                    />
                  </svg>
                </span>
              } @else {
                <span class="word-mask"><span class="word" [style.--i]="$index">{{ word }}</span></span>{{ ' ' }}
              }
            }
          </h1>

          <p class="mt-7 max-w-xl animate-fade-up text-base leading-relaxed text-ink/70 sm:text-lg" style="animation-delay: 550ms">
            {{ lang.t('hero.subtitle') }}
          </p>

          <div class="mt-9 flex animate-fade-up flex-col gap-3 sm:flex-row sm:items-center" style="animation-delay: 680ms">
            <a
              routerLink="/rendez-vous"
              class="btn-primary btn-shine group w-full justify-center !py-3.5 !pe-3 !ps-6 sm:w-auto"
            >
              <svg lucideCalendar [size]="18" aria-hidden="true"></svg>
              {{ lang.t('hero.ctaAppointment') }}
              <span class="ms-1 flex h-8 w-8 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" aria-hidden="true">
                <svg lucideArrowRight [size]="16"></svg>
              </span>
            </a>
            <button
              type="button"
              (click)="whatsapp.openChat()"
              class="btn w-full justify-center bg-white/80 !py-3.5 text-ink ring-1 ring-stone-300/80 backdrop-blur transition hover:-translate-y-0.5 hover:bg-white hover:shadow-lg hover:shadow-brand-950/10 sm:w-auto"
            >
              <svg lucideMessageCircle [size]="18" class="text-[#0e7c3e]" aria-hidden="true"></svg>
              {{ lang.t('hero.ctaWhatsapp') }}
            </button>
          </div>

          <ul class="mt-12 grid max-w-xl animate-fade-up gap-5 border-t border-stone-300/60 pt-7 sm:grid-cols-2 sm:gap-8" style="animation-delay: 820ms">
            <li class="flex items-start gap-3">
              <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700" aria-hidden="true">
                <svg lucideMapPin [size]="17" aria-hidden="true"></svg>
              </span>
              <span class="pt-2 text-sm leading-snug text-ink/70">{{ lang.t('hero.location') }}</span>
            </li>
            <li class="flex items-start gap-3">
              <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700" aria-hidden="true">
                <svg lucideGraduationCap [size]="17" aria-hidden="true"></svg>
              </span>
              <span class="pt-2 text-sm leading-snug text-ink/70">{{ lang.t('hero.qualification') }}</span>
            </li>
          </ul>

          <a
            href="#docteur"
            class="group mt-12 hidden animate-fade-in items-center gap-4 [@media(max-height:820px)]:!hidden text-xs font-semibold uppercase tracking-[0.2em] text-ink/65 transition-colors hover:text-brand-700 lg:inline-flex"
            style="animation-delay: 1.2s"
          >
            <span class="scroll-line h-10 w-px bg-stone-300" aria-hidden="true"></span>
            {{ lang.t('hero.scroll') }}
          </a>
        </div>

        <!-- Photograph: arched editorial frame -->
        <figure class="relative m-0 mx-auto w-full max-w-[22rem] sm:max-w-md lg:col-span-5 lg:me-0 lg:ms-auto lg:max-w-[min(100%,calc((100svh_-_12rem)*0.8))] xl:col-start-8">
          <!-- Decorative orbit + dots behind the frame -->
          <div class="pointer-events-none absolute -inset-6 -z-10 sm:-inset-10" aria-hidden="true">
            <svg class="h-full w-full animate-spin-slow text-brand-300" viewBox="0 0 400 500" fill="none">
              <ellipse cx="200" cy="250" rx="196" ry="246" stroke="currentColor" stroke-width="1" stroke-dasharray="2 8" />
            </svg>
          </div>
          <div class="dot-grid pointer-events-none absolute -bottom-8 -end-8 -z-10 h-40 w-40 rounded-3xl opacity-70" aria-hidden="true"></div>

          <div class="curtain-in relative aspect-[4/5] overflow-hidden rounded-b-[2rem] rounded-t-[999px] bg-brand-100 shadow-[0_40px_80px_-30px_rgb(14_32_29/0.45)]">
            <img
              [src]="clinic.images.reception"
              [alt]="lang.t('alts.hero')"
              class="h-full w-full object-cover object-[50%_30%]"
              width="680"
              height="1020"
              fetchpriority="high"
              decoding="async"
            />
            <div class="absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/30" aria-hidden="true"></div>
            <div class="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-brand-950/40 to-transparent" aria-hidden="true"></div>
          </div>

          <!-- Brand seal -->
          <div
            class="absolute -top-2 end-0 hidden h-24 w-24 animate-scale-in items-center justify-center rounded-full bg-white shadow-xl shadow-brand-950/10 sm:flex lg:-end-4 lg:top-8"
            style="animation-delay: 1.1s"
            aria-hidden="true"
          >
            <svg class="absolute inset-1.5 animate-spin-slow text-brand-400" viewBox="0 0 100 100" fill="none">
              <circle cx="50" cy="50" r="47" stroke="currentColor" stroke-width="1" stroke-dasharray="1 5" stroke-linecap="round" />
            </svg>
            <img src="images/logo.png" alt="" class="h-12 w-12 object-contain" width="48" height="48" decoding="async" />
          </div>

          <!-- Name card -->
          <figcaption class="absolute inset-x-3 -bottom-6 z-10 flex justify-center sm:-start-6 sm:end-auto sm:justify-start">
            <div
              class="flex max-w-full animate-fade-up items-center gap-3 rounded-2xl border border-white/60 bg-white/85 px-5 py-3.5 shadow-2xl shadow-brand-950/15 backdrop-blur-xl"
              style="animation-delay: 1.25s"
            >
              <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-800 text-white" aria-hidden="true">
                <svg lucideGraduationCap [size]="16"></svg>
              </span>
              <div>
                <p class="font-display text-base font-semibold leading-tight text-brand-900">{{ doctorName }}</p>
                <p class="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-700">{{ profession }}</p>
              </div>
            </div>
          </figcaption>
        </figure>
      </div>
    </section>
  `,
})
export class HeroComponent {
  readonly lang = inject(LanguageService);
  readonly whatsapp = inject(WhatsappService);
  readonly clinic = clinicConfig;

  /** The title split into words so each can rise in on its own beat. */
  readonly words = computed(() => this.lang.t('hero.title').split(/\s+/).filter(Boolean));

  get doctorName(): string {
    return this.lang.pick(clinicConfig.doctor.name);
  }

  get profession(): string {
    return this.lang.pick(clinicConfig.doctor.profession);
  }
}
