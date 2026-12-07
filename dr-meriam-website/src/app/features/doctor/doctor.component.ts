import { Component, inject } from '@angular/core';
import { LucideGraduationCap, LucideStethoscope, LucideDynamicIcon } from '@lucide/angular';
import { LanguageService } from '../../core/services/language.service';
import { clinicConfig } from '../../core/config/clinic.config';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SectionHeadingComponent } from '../../shared/components/section-heading.component';

@Component({
  selector: 'app-doctor',
  standalone: true,
  imports: [LucideGraduationCap, LucideStethoscope, LucideDynamicIcon, RevealDirective, SectionHeadingComponent],
  template: `
    <section id="docteur" class="section-padding bg-white">
      <div class="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <!-- Portrait -->
        <div class="relative order-2 lg:order-1" appReveal="scale">
          <div class="relative mx-auto max-w-sm lg:max-w-md">
            <div class="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] bg-brand-100" aria-hidden="true"></div>
            <div class="relative overflow-hidden rounded-[2rem] aspect-[4/5] shadow-xl shadow-brand-950/10 ring-1 ring-brand-950/5">
              <img
                [src]="clinic.images.reception"
                alt="Cabinet d'orthodontie du Dr. Meriam Nasfi Bahri à Gabès"
                class="h-full w-full object-cover object-top"
                loading="lazy"
                decoding="async"
                width="680"
                height="1020"
              />
            </div>
            <div class="absolute -bottom-5 end-6 animate-float rounded-2xl bg-brand-800 px-5 py-3.5 text-white shadow-lg">
              <p class="font-display text-base font-semibold">{{ doctorName }}</p>
              <p class="text-xs text-brand-200">{{ profession }}</p>
            </div>
          </div>
        </div>

        <!-- Content -->
        <div class="order-1 lg:order-2">
          <app-section-heading
            [label]="lang.t('doctor.label')"
            [title]="doctorName"
            [subtitle]="''"
          />
          <p class="-mt-8 text-sm font-bold uppercase tracking-[0.2em] text-brand-600 mb-6" appReveal>
            {{ profession }}
          </p>

          <div class="flex items-start gap-3 rounded-2xl bg-brand-50 border border-brand-100 px-5 py-4 mb-6" appReveal>
            <svg lucideGraduationCap [size]="22" class="mt-0.5 shrink-0 text-brand-700" aria-hidden="true"></svg>
            <p class="text-sm leading-relaxed text-ink/75">
              {{ qualification }}
            </p>
          </div>

          <p class="text-base leading-relaxed text-ink/70 mb-8" appReveal [attr.data-reveal-delay]="'80ms'">
            {{ lang.t('doctor.intro') }}
          </p>

          <div appReveal [attr.data-reveal-delay]="'140ms'">
            <p class="text-xs font-bold uppercase tracking-[0.2em] text-ink/50 mb-4 flex items-center gap-2">
              <svg lucideStethoscope [size]="15" aria-hidden="true"></svg>
              {{ lang.t('doctor.specialtiesLabel') }}
            </p>
            <ul class="grid gap-3 sm:grid-cols-2">
              @for (item of specialties; track item.label; let i = $index) {
                <li
                  class="group flex items-center gap-3.5 rounded-2xl border border-stone-200 bg-white px-4 py-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lg hover:shadow-brand-950/10"
                  appReveal
                  [attr.data-reveal-delay]="(i * 70) + 'ms'"
                >
                  <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700 transition-colors duration-300 group-hover:bg-brand-800 group-hover:text-white">
                    <svg [lucideIcon]="item.icon" [size]="19" aria-hidden="true"></svg>
                  </span>
                  <span class="text-sm font-semibold leading-snug text-ink/80">{{ item.label }}</span>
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

  get doctorName(): string {
    return this.lang.lang() === 'ar' ? clinicConfig.doctor.nameAr : clinicConfig.doctor.name;
  }

  get profession(): string {
    return this.lang.lang() === 'ar' ? clinicConfig.doctor.professionAr : clinicConfig.doctor.profession;
  }

  get qualification(): string {
    return this.lang.lang() === 'ar' ? clinicConfig.doctor.qualificationAr : clinicConfig.doctor.qualification;
  }

  private readonly specialtyIcons = ['baby', 'user', 'sparkles', 'bone'];

  get specialties(): { label: string; icon: string }[] {
    const n = this.lang.arrayLength('doctor.specialties');
    return Array.from({ length: n }, (_, i) => ({
      label: this.lang.tArr('doctor.specialties', i),
      icon: this.specialtyIcons[i] ?? 'sparkles',
    }));
  }
}
