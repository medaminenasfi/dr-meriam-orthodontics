import { Component, inject } from '@angular/core';
import { LucideUtensilsCrossed, LucideSparkles, LucideShieldCheck, LucideBaby } from '@lucide/angular';
import { LanguageService } from '../../core/services/language.service';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SectionHeadingComponent } from '../../shared/components/section-heading.component';
import { SpotlightDirective } from '../../shared/directives/spotlight.directive';
import { AmbientComponent } from '../../shared/components/ambient.component';

@Component({
  selector: 'app-advice',
  standalone: true,
  imports: [LucideUtensilsCrossed, LucideSparkles, LucideShieldCheck, LucideBaby, RevealDirective, SpotlightDirective, SectionHeadingComponent, AmbientComponent],
  template: `
    <section id="regles" class="section-padding relative isolate overflow-hidden bg-brand-950 text-brand-50">
      <app-ambient [dark]="true" />

      <div class="container-site relative">
        <app-section-heading
          [label]="lang.t('advice.label')"
          [title]="lang.t('advice.title')"
          [subtitle]="lang.t('advice.subtitle')"
          tone="inverse"
          [split]="true"
        />

        <div class="grid gap-10 lg:grid-cols-2 lg:gap-12">
          <!-- Food advice -->
          <div appReveal>
            <div class="flex items-center gap-3">
              <span class="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 text-brand-50 shadow-lg shadow-black/20" aria-hidden="true">
                <svg lucideUtensilsCrossed [size]="18" aria-hidden="true"></svg>
              </span>
              <h3 class="font-display text-2xl font-semibold">{{ lang.t('advice.foodTitle') }}</h3>
            </div>

            <div class="mt-6 space-y-4">
              <div appSpotlight class="overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-colors duration-500 hover:border-brand-300/30">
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
              <div appSpotlight class="overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-colors duration-500 hover:border-brand-300/30">
                <h4 class="text-sm font-bold uppercase tracking-wider text-brand-300">{{ lang.t('advice.foodAlignersTitle') }}</h4>
                <p class="mt-3 text-sm leading-relaxed text-brand-100/80">{{ lang.t('advice.foodAlignersText') }}</p>
              </div>
            </div>
          </div>

          <!-- Hygiene advice -->
          <div appReveal [attr.data-reveal-delay]="'120ms'">
            <div class="flex items-center gap-3">
              <span class="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 text-brand-50 shadow-lg shadow-black/20" aria-hidden="true">
                <svg lucideSparkles [size]="18" aria-hidden="true"></svg>
              </span>
              <h3 class="font-display text-2xl font-semibold">{{ lang.t('advice.hygieneTitle') }}</h3>
            </div>

            <div class="mt-6 space-y-4">
              @for (h of hygiene; track h.title; let i = $index) {
                <div appSpotlight appReveal="blur" [attr.data-reveal-delay]="(i * 110) + 'ms'" class="flex items-start gap-4 overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-colors duration-500 hover:border-brand-300/30">
                  <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-brand-200 ring-1 ring-white/10" aria-hidden="true">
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
