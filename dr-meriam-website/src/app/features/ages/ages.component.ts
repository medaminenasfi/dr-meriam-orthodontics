import { Component, inject } from '@angular/core';
import { LucideDynamicIcon } from '@lucide/angular';
import { LanguageService } from '../../core/services/language.service';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SectionHeadingComponent } from '../../shared/components/section-heading.component';
import { SpotlightDirective } from '../../shared/directives/spotlight.directive';

@Component({
  selector: 'app-ages',
  standalone: true,
  imports: [LucideDynamicIcon, RevealDirective, SpotlightDirective, SectionHeadingComponent],
  template: `
    <section id="quand-consulter" class="section-padding relative overflow-hidden bg-white">
      <div class="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-200 to-transparent" aria-hidden="true"></div>
      <div class="container-site">
        <app-section-heading
          [split]="true"
          [label]="lang.t('ages.label')"
          [title]="lang.t('ages.title')"
          [subtitle]="lang.t('ages.subtitle')"
        />

        <div class="grid gap-5 lg:grid-cols-3">
          @for (a of ages; track a.title; let i = $index) {
            <article
              appSpotlight
              appReveal
              [attr.data-reveal-delay]="(i * 110) + 'ms'"
              class="group relative flex flex-col gap-8 overflow-hidden rounded-[2rem] bg-cream p-7 ring-1 sm:flex-row sm:gap-8 lg:flex-col ring-stone-200/70 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand-950/10 sm:p-8"
            >
              <div class="flex items-start justify-between sm:flex-col sm:justify-start sm:gap-4 lg:flex-row lg:justify-between lg:gap-0">
                <span class="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-700 to-brand-950 text-brand-100 shadow-lg shadow-brand-950/20 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" aria-hidden="true">
                  <svg [lucideIcon]="a.icon" [size]="22"></svg>
                </span>
                <span class="font-display text-2xl font-medium text-brand-500" aria-hidden="true">{{ '0' + (i + 1) }}</span>
              </div>
              <div class="min-w-0">
                <h3 class="font-display text-xl font-semibold text-ink">{{ a.title }}</h3>
                <span class="reveal-line mt-4 block h-px w-12 bg-brand-600" aria-hidden="true"></span>
                <p class="mt-4 text-[15px] leading-relaxed text-ink/70">{{ a.text }}</p>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class AgesComponent {
  readonly lang = inject(LanguageService);

  private readonly icons = ['baby', 'smile', 'user'];

  get ages(): { title: string; text: string; icon: string }[] {
    const n = this.lang.arrayLength('ages.items');
    return Array.from({ length: n }, (_, i) => ({
      title: this.lang.tIdx('ages.items', i, 'title'),
      text: this.lang.tIdx('ages.items', i, 'text'),
      icon: this.icons[i] ?? 'user',
    }));
  }
}
