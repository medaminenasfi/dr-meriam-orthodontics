import { Component, inject, signal } from '@angular/core';
import { LucideChevronDown } from '@lucide/angular';
import { LanguageService } from '../../core/services/language.service';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SectionHeadingComponent } from '../../shared/components/section-heading.component';
import { SpotlightDirective } from '../../shared/directives/spotlight.directive';
import { AmbientComponent } from '../../shared/components/ambient.component';

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [LucideChevronDown, RevealDirective, SpotlightDirective, SectionHeadingComponent, AmbientComponent],
  template: `
    <section id="faq" class="section-padding grain relative isolate overflow-hidden bg-cream">
      <app-ambient />
      <div class="container-site max-w-3xl">
        <app-section-heading
          size="page"
          [label]="lang.t('faq.label')"
          [title]="lang.t('faq.title')"
        />

        <div class="space-y-3">
          @for (item of items; track item.q; let i = $index) {
            <div
              appSpotlight
              [class]="'overflow-hidden rounded-[1.5rem] border transition-all duration-500 ' + (openIndex() === i ? 'border-brand-300 bg-white shadow-xl shadow-brand-950/5' : 'border-stone-200/80 bg-white/70 hover:border-brand-200 hover:bg-white')"
              appReveal
              [attr.data-reveal-delay]="(i * 70) + 'ms'"
            >
              <h3>
                <button
                  type="button"
                  class="flex w-full items-center gap-4 px-5 py-5 text-start sm:px-6"
                  [attr.aria-expanded]="openIndex() === i"
                  [attr.aria-controls]="'faq-panel-' + i"
                  [attr.id]="'faq-button-' + i"
                  (click)="toggle(i)"
                >
                  <span class="w-8 shrink-0 font-display text-lg font-medium text-brand-600" aria-hidden="true">{{ (i + 1).toString().padStart(2, '0') }}</span>
                  <span class="flex-1 text-sm font-semibold text-ink sm:text-base">{{ item.q }}</span>
                  <svg
                    lucideChevronDown
                    [size]="18"
                    class="shrink-0 rounded-full text-brand-700 transition-transform duration-500"
                    [class.rotate-180]="openIndex() === i"
                    aria-hidden="true"
                  ></svg>
                </button>
              </h3>
              <div
                [id]="'faq-panel-' + i"
                role="region"
                [attr.aria-labelledby]="'faq-button-' + i"
                [class]="'grid transition-[grid-template-rows] duration-300 ease-in-out ' + (openIndex() === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')"
              >
                <div class="overflow-hidden">
                  <p class="pb-6 pe-6 ps-[4.25rem] text-sm leading-relaxed text-ink/70 sm:pe-8 sm:ps-[4.5rem] sm:text-[15px]">{{ item.a }}</p>
                </div>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class FaqComponent {
  readonly lang = inject(LanguageService);
  readonly openIndex = signal<number | null>(0);

  get items(): { q: string; a: string }[] {
    const n = this.lang.arrayLength('faq.items');
    return Array.from({ length: n }, (_, i) => ({
      q: this.lang.tIdx('faq.items', i, 'q'),
      a: this.lang.tIdx('faq.items', i, 'a'),
    }));
  }

  toggle(i: number): void {
    this.openIndex.set(this.openIndex() === i ? null : i);
  }
}
