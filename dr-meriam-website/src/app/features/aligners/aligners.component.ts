import { Component, inject } from '@angular/core';
import { LucideCalendar } from '@lucide/angular';
import { LanguageService } from '../../core/services/language.service';
import { clinicConfig } from '../../core/config/clinic.config';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SectionHeadingComponent } from '../../shared/components/section-heading.component';

@Component({
  selector: 'app-aligners',
  standalone: true,
  imports: [LucideCalendar, RevealDirective, SectionHeadingComponent],
  template: `
    <section id="aligneurs" class="section-padding bg-brand-950 text-brand-50 relative overflow-hidden">
      <div class="pointer-events-none absolute -top-40 end-0 h-[420px] w-[420px] rounded-full bg-brand-800/40 blur-3xl" aria-hidden="true"></div>

      <div class="container-site relative grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <!-- Image -->
        <div class="relative order-2 lg:order-1" appReveal="scale">
          <div class="relative overflow-hidden rounded-[2rem] aspect-[4/3] shadow-2xl shadow-black/30">
            <img
              [src]="clinic.images.aligners"
              alt="Aligneurs dentaires transparents"
              class="h-full w-full object-cover"
              loading="lazy"
              width="800"
              height="600"
            />
          </div>
          <div class="absolute -bottom-6 start-6 rounded-2xl bg-white px-5 py-4 text-ink shadow-xl max-w-[240px]">
            <p class="text-xs font-bold uppercase tracking-wider text-brand-600">{{ lang.t('aligners.label') }}</p>
            <p class="mt-1 text-sm font-semibold leading-snug">{{ lang.t('aligners.title') }}</p>
          </div>
        </div>

        <!-- Content -->
        <div class="order-1 lg:order-2">
          <app-section-heading
            [label]="lang.t('aligners.label')"
            [title]="lang.t('aligners.title')"
            [subtitle]="lang.t('aligners.intro')"
          />

          <ul class="mt-8 grid gap-4 sm:grid-cols-2">
            @for (point of points; track point.title; let i = $index) {
              <li
                class="rounded-2xl border border-brand-800/60 bg-brand-900/40 p-5 backdrop-blur-sm"
                appReveal
                [attr.data-reveal-delay]="(i * 80) + 'ms'"
              >
                <p class="text-sm font-bold text-brand-300">{{ point.title }}</p>
                <p class="mt-1.5 text-sm leading-relaxed text-brand-100/70">{{ point.description }}</p>
              </li>
            }
          </ul>

          <p class="mt-8 rounded-2xl border border-brand-700/50 bg-brand-900/50 px-5 py-4 text-sm leading-relaxed text-brand-200/80" appReveal>
            {{ lang.t('aligners.note') }}
          </p>

          <div class="mt-8" appReveal>
            <a href="#rendez-vous" class="btn-primary">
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

  get points(): { title: string; description: string }[] {
    const n = this.lang.arrayLength('aligners.points');
    return Array.from({ length: n }, (_, i) => ({
      title: this.lang.tIdx('aligners.points', i, 'title'),
      description: this.lang.tIdx('aligners.points', i, 'description'),
    }));
  }
}
