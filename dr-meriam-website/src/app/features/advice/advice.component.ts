import { Component, inject } from '@angular/core';
import { LucideUtensilsCrossed, LucideSparkles, LucideShieldCheck, LucideBaby } from '@lucide/angular';
import { LanguageService } from '../../core/services/language.service';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SectionHeadingComponent } from '../../shared/components/section-heading.component';

@Component({
  selector: 'app-advice',
  standalone: true,
  imports: [LucideUtensilsCrossed, LucideSparkles, LucideShieldCheck, LucideBaby, RevealDirective, SectionHeadingComponent],
  template: `
    <section id="regles" class="relative overflow-hidden section-padding bg-brand-950 text-brand-50">
      <div class="pointer-events-none absolute inset-0" aria-hidden="true">
        <div class="absolute -top-32 start-0 h-[360px] w-[360px] animate-drift rounded-full bg-brand-800/40 blur-3xl"></div>
        <div class="absolute -bottom-24 -end-24 h-[320px] w-[320px] animate-drift-alt rounded-full bg-brand-900/50 blur-3xl"></div>
      </div>

      <div class="container-site relative">
        <app-section-heading
          [label]="lang.t('advice.label')"
          [title]="lang.t('advice.title')"
          [subtitle]="lang.t('advice.subtitle')"
          tone="inverse"
        />

        <div class="mt-12 grid gap-10 lg:grid-cols-2">
          <!-- Food advice -->
          <div appReveal>
            <div class="flex items-center gap-3">
              <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-800/70 text-brand-300">
                <svg lucideUtensilsCrossed [size]="18" aria-hidden="true"></svg>
              </span>
              <h3 class="font-display text-xl font-semibold">{{ lang.t('advice.foodTitle') }}</h3>
            </div>

            <div class="mt-6 space-y-4">
              <div class="rounded-2xl border border-brand-800/60 bg-brand-900/40 p-5">
                <h4 class="text-sm font-bold uppercase tracking-wider text-brand-300">{{ lang.t('advice.foodFixedTitle') }}</h4>
                <ul class="mt-3 space-y-2">
                  @for (b of foodFixed; track b; let i = $index) {
                    <li class="flex items-start gap-2.5 text-sm leading-relaxed text-brand-100/80">
                      <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" aria-hidden="true"></span>
                      {{ b }}
                    </li>
                  }
                </ul>
              </div>
              <div class="rounded-2xl border border-brand-800/60 bg-brand-900/40 p-5">
                <h4 class="text-sm font-bold uppercase tracking-wider text-brand-300">{{ lang.t('advice.foodAlignersTitle') }}</h4>
                <p class="mt-3 text-sm leading-relaxed text-brand-100/80">{{ lang.t('advice.foodAlignersText') }}</p>
              </div>
            </div>
          </div>

          <!-- Hygiene advice -->
          <div appReveal [attr.data-reveal-delay]="'120ms'">
            <div class="flex items-center gap-3">
              <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-800/70 text-brand-300">
                <svg lucideSparkles [size]="18" aria-hidden="true"></svg>
              </span>
              <h3 class="font-display text-xl font-semibold">{{ lang.t('advice.hygieneTitle') }}</h3>
            </div>

            <div class="mt-6 space-y-4">
              @for (h of hygiene; track h.title; let i = $index) {
                <div class="flex items-start gap-4 rounded-2xl border border-brand-800/60 bg-brand-900/40 p-5">
                  <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-800/70 text-brand-300">
                    @switch (i) {
                      @case (0) { <svg lucideShieldCheck [size]="16" aria-hidden="true"></svg> }
                      @case (1) { <svg lucideSparkles [size]="16" aria-hidden="true"></svg> }
                      @default { <svg lucideBaby [size]="16" aria-hidden="true"></svg> }
                    }
                  </span>
                  <div>
                    <h4 class="text-sm font-bold text-brand-50">{{ h.title }}</h4>
                    <p class="mt-1 text-sm leading-relaxed text-brand-100/75">{{ h.text }}</p>
                  </div>
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class AdviceComponent {
  readonly lang = inject(LanguageService);

  get foodFixed(): string[] {
    return Array.from({ length: this.lang.arrayLength('advice.foodFixed') }, (_, i) =>
      this.lang.tArr('advice.foodFixed', i)
    );
  }

  get hygiene(): { title: string; text: string }[] {
    const n = this.lang.arrayLength('advice.hygiene');
    return Array.from({ length: n }, (_, i) => ({
      title: this.lang.tIdx('advice.hygiene', i, 'title'),
      text: this.lang.tIdx('advice.hygiene', i, 'text'),
    }));
  }
}
