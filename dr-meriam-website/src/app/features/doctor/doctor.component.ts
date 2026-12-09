import { Component, computed, inject } from '@angular/core';
import { LucideGraduationCap, LucideStethoscope, LucideDynamicIcon } from '@lucide/angular';
import { LanguageService } from '../../core/services/language.service';
import { clinicConfig } from '../../core/config/clinic.config';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SpotlightDirective } from '../../shared/directives/spotlight.directive';

@Component({
  selector: 'app-doctor',
  standalone: true,
  imports: [LucideGraduationCap, LucideStethoscope, LucideDynamicIcon, RevealDirective, SpotlightDirective],
  template: `
    <section id="docteur" class="section-padding relative overflow-hidden bg-white">
      <div class="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-200 to-transparent" aria-hidden="true"></div>

      <div class="container-site grid items-center gap-16 lg:grid-cols-12 lg:gap-12 xl:gap-20">
        <!-- Visual composition -->
        <div class="relative order-2 mx-auto w-full max-w-md pb-10 lg:order-1 lg:col-span-5 lg:max-w-none lg:pb-0">
          <div class="dot-grid pointer-events-none absolute -start-6 -top-6 h-48 w-48 rounded-3xl opacity-60" aria-hidden="true"></div>

          <div class="relative aspect-[4/5] overflow-hidden rounded-b-[2rem] rounded-t-[999px] bg-brand-50 shadow-[0_40px_80px_-35px_rgb(14_32_29/0.4)]" appReveal="clip">
            <img
              [src]="clinic.gallery[2]"
              [alt]="lang.t('alts.desk')"
              class="parallax h-full w-full object-cover object-center"
              loading="lazy"
              decoding="async"
              width="680"
              height="1020"
            />
            <div class="absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-brand-950/5" aria-hidden="true"></div>
          </div>

          <!-- Doctor inset -->
          <div
            class="absolute -bottom-2 end-0 flex items-center gap-3 rounded-full bg-white p-2 pe-6 shadow-2xl shadow-brand-950/15 ring-1 ring-stone-200/70 sm:-end-6 lg:-bottom-8"
            appReveal="blur"
            [attr.data-reveal-delay]="'450ms'"
          >
            <span class="relative h-16 w-16 shrink-0 overflow-hidden rounded-full ring-2 ring-brand-200">
              <img
                [src]="clinic.images.reception"
                alt=""
                class="h-full w-full scale-[1.9] object-cover object-[48%_24%]"
                loading="lazy"
                decoding="async"
                width="680"
                height="1020"
              />
            </span>
            <span>
              <span class="block font-display text-base font-semibold leading-tight text-brand-900">{{ doctorName }}</span>
              <span class="block text-xs font-semibold uppercase tracking-[0.14em] text-brand-700">{{ profession }}</span>
            </span>
          </div>
        </div>

        <!-- Content -->
        <div class="order-1 lg:order-2 lg:col-span-7">
          <div appReveal>
            <span class="section-label">
              <span class="reveal-line h-px w-8 bg-brand-600" aria-hidden="true"></span>
              {{ lang.t('doctor.label') }}
            </span>
            <h2 class="section-title mt-5 text-balance tracking-[-0.01em]">{{ doctorName }}</h2>
            <p class="mt-3 text-sm font-semibold uppercase tracking-[0.22em] text-brand-700">{{ profession }}</p>
          </div>

          <figure class="relative mt-8 border-s-2 border-brand-300 ps-6" appReveal="blur" [attr.data-reveal-delay]="'80ms'">
            <p class="text-lg leading-relaxed text-ink/75 sm:text-xl sm:leading-relaxed">
              {{ lang.t('doctor.intro') }}
            </p>
            <figcaption class="mt-5 flex items-center gap-3 text-sm text-ink/70">
              <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700" aria-hidden="true">
                <svg lucideGraduationCap [size]="16"></svg>
              </span>
              {{ qualification }}
            </figcaption>
          </figure>

          <div class="mt-12" appReveal [attr.data-reveal-delay]="'140ms'">
            <p class="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-ink/65">
              <svg lucideStethoscope [size]="15" aria-hidden="true"></svg>
              {{ lang.t('doctor.specialtiesLabel') }}
            </p>
            <ul class="grid gap-x-8 sm:grid-cols-2">
              @for (item of specialties(); track item.label; let i = $index) {
                <li
                  appSpotlight
                  appReveal
                  [attr.data-reveal-delay]="(i * 90) + 'ms'"
                  class="group relative -mx-3 flex items-center gap-4 rounded-2xl px-3 py-5"
                >
                  <span class="absolute inset-x-3 top-0 h-px bg-stone-200" aria-hidden="true"></span>
                  <span class="reveal-line absolute inset-x-3 top-0 h-px bg-brand-600" aria-hidden="true"></span>
                  <span class="w-9 shrink-0 font-display text-2xl font-medium text-brand-500 transition-colors duration-300 group-hover:text-brand-800" aria-hidden="true">
                    {{ (i + 1).toString().padStart(2, '0') }}
                  </span>
                  <span class="flex-1 text-[15px] font-semibold leading-snug text-ink/85">{{ item.label }}</span>
                  <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700 transition-all duration-500 group-hover:rotate-[360deg] group-hover:bg-brand-800 group-hover:text-white" aria-hidden="true">
                    <svg [lucideIcon]="item.icon" [size]="18"></svg>
                  </span>
                </li>
              }
            </ul>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class DoctorComponent {
  readonly lang = inject(LanguageService);
  readonly clinic = clinicConfig;

  private readonly specialtyIcons = ['baby', 'user', 'sparkles', 'bone'];

  readonly specialties = computed(() =>
    Array.from({ length: this.lang.arrayLength('doctor.specialties') }, (_, i) => ({
      label: this.lang.tArr('doctor.specialties', i),
      icon: this.specialtyIcons[i] ?? 'sparkles',
    }))
  );

  get doctorName(): string {
    return this.lang.pick(clinicConfig.doctor.name);
  }

  get profession(): string {
    return this.lang.pick(clinicConfig.doctor.profession);
  }

  get qualification(): string {
    return this.lang.pick(clinicConfig.doctor.qualification);
  }
}
