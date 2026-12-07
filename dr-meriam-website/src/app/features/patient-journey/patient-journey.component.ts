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

        <ol class="relative grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <!-- Connector line (desktop) -->
          <div class="pointer-events-none absolute top-8 inset-x-12 hidden h-px animate-fade-in bg-gradient-to-r from-brand-200 via-brand-300 to-brand-200 xl:block" style="animation-delay: 500ms" aria-hidden="true"></div>

          @for (step of steps; track step.title; let i = $index) {
            <li
              class="group relative flex flex-col rounded-3xl border border-stone-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl hover:shadow-brand-950/10"
              appReveal
              [attr.data-reveal-delay]="(i * 120) + 'ms'"
            >
              <div class="flex items-center gap-4 mb-5">
                <span class="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-800 text-white shadow-lg shadow-brand-900/20 transition-colors duration-300 group-hover:bg-brand-700">
                  <svg [lucideIcon]="step.icon" [size]="24" aria-hidden="true"></svg>
                </span>
                <span class="font-display text-4xl font-medium text-brand-200 transition-colors duration-300 group-hover:text-brand-400">{{ pad(i + 1) }}</span>
              </div>
              <h3 class="text-lg font-bold text-ink">{{ step.title }}</h3>
              <p class="mt-2 text-sm leading-relaxed text-ink/60">{{ step.description }}</p>
              <p class="mt-3 border-s-2 border-brand-200 ps-3 text-xs leading-relaxed text-ink/50">{{ step.detail }}</p>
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

  get steps(): { title: string; description: string; detail: string; icon: string }[] {
    const n = this.lang.arrayLength('journey.steps');
    return Array.from({ length: n }, (_, i) => ({
      title: this.lang.tIdx('journey.steps', i, 'title'),
      description: this.lang.tIdx('journey.steps', i, 'description'),
      detail: this.lang.tIdx('journey.steps', i, 'detail'),
      icon: ['messages-square', 'clipboard-check', 'file-text', 'calendar-check'][i] ?? 'sparkles',
    }));
  }

  pad(n: number): string {
    return String(n).padStart(2, '0');
  }
}
