import { Component, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  LucideCheck, LucideCalendar, LucideMessageCircle, LucideAward,
  LucideArmchair, LucideCreditCard, LucideTv, LucideArrowRight,
} from '@lucide/angular';
import { LanguageService } from '../../core/services/language.service';
import { clinicConfig } from '../../core/config/clinic.config';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SpotlightDirective } from '../../shared/directives/spotlight.directive';

/** Index of the badge shown over the clinic photo instead of as a card. */
const FEATURED = 2;

@Component({
  selector: 'app-trust',
  standalone: true,
  imports: [
    RouterLink,
    LucideCheck,
    LucideCalendar,
    LucideMessageCircle,
    LucideAward,
    LucideArmchair,
    LucideCreditCard,
    LucideTv,
    LucideArrowRight,
    RevealDirective,
    SpotlightDirective,
  ],
  template: `
    <section id="confiance" class="section-padding grain relative isolate overflow-hidden bg-cream">
      <div class="pointer-events-none absolute -end-40 top-1/4 -z-10 h-[520px] w-[520px] animate-drift rounded-full bg-brand-100/70 blur-3xl" aria-hidden="true"></div>

      <div class="container-site">
        <!-- Heading: split so the right column is never empty -->
        <div class="mb-12 grid gap-6 lg:mb-16 lg:grid-cols-12 lg:items-end" appReveal>
          <div class="lg:col-span-7">
            <span class="section-label">
              <span class="reveal-line h-px w-8 bg-brand-600" aria-hidden="true"></span>
              {{ lang.t('trust.label') }}
            </span>
            <h2 class="section-title mt-5 text-balance tracking-[-0.01em]">{{ lang.t('trust.title') }}</h2>
          </div>
          <p class="text-base leading-relaxed text-ink/70 sm:text-lg lg:col-span-5 lg:pb-2">{{ lang.t('trust.subtitle') }}</p>
        </div>

        <!-- Bento -->
        <div class="grid gap-5 lg:grid-cols-12">
          <figure class="group relative m-0 min-h-[360px] overflow-hidden rounded-[2rem] bg-brand-900 lg:col-span-7 lg:row-span-2 lg:min-h-[460px]" appReveal="clip">
            <img
              [src]="clinic.gallery[1]"
              [alt]="lang.t('alts.waitingRoom')"
              class="parallax absolute inset-0 h-full w-full object-cover"
              loading="lazy"
              decoding="async"
              width="1024"
              height="768"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-brand-950/85 via-brand-950/20 to-transparent" aria-hidden="true"></div>
            @if (featured(); as f) {
              <figcaption class="absolute inset-x-4 bottom-4 flex items-start gap-4 rounded-2xl border border-white/15 bg-brand-950/55 p-5 text-white backdrop-blur-md sm:inset-x-6 sm:bottom-6 sm:p-6">
                <span class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-brand-100 ring-1 ring-white/20" aria-hidden="true">
                  <svg lucideTv [size]="20"></svg>
                </span>
                <span>
                  <span class="block font-display text-xl font-semibold">{{ f.title }}</span>
                  <span class="mt-1 block text-sm leading-relaxed text-white/85">{{ f.text }}</span>
                </span>
              </figcaption>
            }
          </figure>

          @for (b of cards(); track b.title; let i = $index) {
            <article
              appSpotlight
              appReveal
              [attr.data-reveal-delay]="(120 + i * 110) + 'ms'"
              class="group relative flex flex-col justify-between gap-10 overflow-hidden rounded-[2rem] bg-white p-7 ring-1 ring-stone-200/70 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand-950/10 sm:p-8 lg:col-span-5"
            >
              <div class="flex items-start justify-between">
                <span class="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-700 to-brand-950 text-brand-100 shadow-lg shadow-brand-950/20 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" aria-hidden="true">
                  @switch (b.index) {
                    @case (0) { <svg lucideArmchair [size]="22"></svg> }
                    @case (1) { <svg lucideCreditCard [size]="22"></svg> }
                    @default { <svg lucideTv [size]="22"></svg> }
                  }
                </span>
                <span class="font-display text-2xl font-medium text-brand-500" aria-hidden="true">{{ (i + 1).toString().padStart(2, '0') }}</span>
              </div>
              <div>
                <h3 class="font-display text-xl font-semibold text-ink">{{ b.title }}</h3>
                <p class="mt-2 text-[15px] leading-relaxed text-ink/70">{{ b.text }}</p>
              </div>
            </article>
          }
        </div>

        <!-- Credentials + CTA -->
        <div class="mt-5 grid gap-5 lg:grid-cols-12">
          <div class="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-800 via-brand-900 to-brand-950 p-7 sm:p-10 lg:col-span-7" appReveal>
            <svg lucideAward [size]="220" class="pointer-events-none absolute -bottom-10 -end-10 text-white/[0.04]" aria-hidden="true"></svg>
            <div class="relative flex items-center gap-4">
              <span class="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-brand-200 ring-1 ring-white/15" aria-hidden="true">
                <svg lucideAward [size]="20"></svg>
              </span>
              <h3 class="font-display text-xl font-semibold text-brand-50 sm:text-2xl">{{ lang.t('trust.credentialsTitle') }}</h3>
            </div>
            <ul class="relative mt-7 divide-y divide-white/10">
              @for (c of credentials(); track $index; let i = $index) {
                <li class="flex items-start gap-4 py-4 first:pt-0 last:pb-0" appReveal="blur" [attr.data-reveal-delay]="(i * 90) + 'ms'">
                  <span class="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-300 text-brand-950" aria-hidden="true">
                    <svg lucideCheck [size]="13"></svg>
                  </span>
                  <span class="text-[15px] leading-relaxed text-brand-50/90">{{ c }}</span>
                </li>
              }
            </ul>
          </div>

          <!-- CTA with an orbiting gradient border -->
          <div class="border-orbit rounded-[2rem] p-px lg:col-span-5" appReveal [attr.data-reveal-delay]="'120ms'">
            <div class="relative flex h-full flex-col justify-between gap-10 overflow-hidden rounded-[calc(2rem-1px)] bg-brand-950 p-7 text-brand-50 sm:p-10">
              <div class="pointer-events-none absolute -end-24 -top-24 h-72 w-72" aria-hidden="true">
                <span class="absolute inset-0 animate-ping rounded-full border border-brand-300/20 [animation-duration:3.5s]"></span>
                <span class="absolute inset-10 rounded-full border border-brand-300/15"></span>
                <span class="absolute inset-20 rounded-full bg-brand-500/20 blur-2xl"></span>
              </div>
              <div class="relative">
                <h3 class="font-display text-2xl font-semibold leading-tight text-balance sm:text-3xl">{{ lang.t('trust.ctaTitle') }}</h3>
                <p class="mt-4 text-[15px] leading-relaxed text-brand-100/80">{{ lang.t('trust.ctaText') }}</p>
              </div>
              <div class="relative flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <a routerLink="/rendez-vous" class="btn-mint btn-shine group !py-3.5">
                  <svg lucideCalendar [size]="17" aria-hidden="true"></svg>
                  {{ lang.t('trust.ctaButton') }}
                  <svg lucideArrowRight [size]="16" class="transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100" aria-hidden="true"></svg>
                </a>
                <a
                  [href]="clinic.clinic.whatsappUrl"
                  target="_blank"
                  rel="noopener"
                  class="btn bg-white/10 !py-3.5 text-white ring-1 ring-white/15 hover:bg-white/15"
                >
                  <svg lucideMessageCircle [size]="17" aria-hidden="true"></svg>
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class TrustComponent {
  readonly lang = inject(LanguageService);
  readonly clinic = clinicConfig;

  readonly badges = computed(() => {
    const n = Math.min(
      this.lang.arrayLength('trust.badgeTitles'),
      this.lang.arrayLength('trust.badges')
    );
    return Array.from({ length: n }, (_, i) => ({
      index: i,
      title: this.lang.tArr('trust.badgeTitles', i),
      text: this.lang.tArr('trust.badges', i),
    }));
  });

  /** The comfort badge rides on the waiting-room photo. */
  readonly featured = computed(() => this.badges()[FEATURED] ?? null);
  readonly cards = computed(() => this.badges().filter((b) => b.index !== FEATURED));

  readonly credentials = computed(() =>
    Array.from({ length: this.lang.arrayLength('trust.credentials') }, (_, i) =>
      this.lang.tArr('trust.credentials', i)
    )
  );
}
