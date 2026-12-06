import { Component, inject } from '@angular/core';
import { LucideDynamicIcon } from '@lucide/angular';
import { LanguageService } from '../../core/services/language.service';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SectionHeadingComponent } from '../../shared/components/section-heading.component';

@Component({
  selector: 'app-patient-journey',
  standalone: true,
  imports: [LucideDynamicIcon, RevealDirective, SectionHeadingComponent],
  template: `
    <section class="section-padding bg-white">
      <div class="container-site">
        <app-section-heading
          [label]="lang.t('journey.label')"
          [title]="lang.t('journey.title')"
          [subtitle]="lang.t('journey.subtitle')"
        />

        <ol class="relative grid gap-10 md:grid-cols-2 xl:grid-cols-4">
          <!-- Connector line (desktop) -->
          <div class="pointer-events-none absolute top-7 inset-x-10 hidden h-px bg-gradient-to-r from-brand-200 via-brand-300 to-brand-200 xl:block" aria-hidden="true"></div>

          @for (step of steps; track step.title; let i = $index) {
            <li class="relative" appReveal [attr.data-reveal-delay]="(i * 120) + 'ms'">
              <div class="flex items-center gap-4 mb-4">
                <span class="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-800 text-white shadow-lg shadow-brand-900/20">
                  <svg [lucideIcon]="step.icon" [size]="24" aria-hidden="true"></svg>
                </span>
                <span class="font-display text-4xl font-medium text-brand-200">{{ pad(i + 1) }}</span>
              </div>
              <h3 class="text-lg font-bold text-ink">{{ step.title }}</h3>
              <p class="mt-2 text-sm leading-relaxed text-ink/60">{{ step.description }}</p>
            </li>
          }
        </ol>

        <p class="mt-12 max-w-3xl rounded-2xl bg-brand-50 border border-brand-100 px-6 py-5 text-sm leading-relaxed text-ink/70" appReveal>
          {{ lang.t('journey.note') }}
        </p>
      </div>
    </section>
  `,
})
export class PatientJourneyComponent {
  readonly lang = inject(LanguageService);

  get steps(): { title: string; description: string; icon: string }[] {
    const n = this.lang.arrayLength('journey.steps');
    return Array.from({ length: n }, (_, i) => ({
      title: this.lang.tIdx('journey.steps', i, 'title'),
      description: this.lang.tIdx('journey.steps', i, 'description'),
      icon: ['messages-square', 'clipboard-check', 'file-text', 'calendar-check'][i] ?? 'circle',
    }));
  }

  pad(n: number): string {
    return String(n).padStart(2, '0');
  }
}
