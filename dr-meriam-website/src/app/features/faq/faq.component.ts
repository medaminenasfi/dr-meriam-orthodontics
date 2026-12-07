import { Component, inject, signal } from '@angular/core';
import { LucideChevronDown } from '@lucide/angular';
import { LanguageService } from '../../core/services/language.service';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SectionHeadingComponent } from '../../shared/components/section-heading.component';

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [LucideChevronDown, RevealDirective, SectionHeadingComponent],
  template: `
    <section id="faq" class="section-padding bg-white">
      <div class="container-site max-w-3xl">
        <app-section-heading
          [label]="lang.t('faq.label')"
          [title]="lang.t('faq.title')"
        />

        <div class="space-y-3">
          @for (item of items; track item.q; let i = $index) {
            <div
              class="overflow-hidden rounded-2xl border transition-colors"
              [class]="'overflow-hidden rounded-2xl border transition-colors ' + (openIndex() === i ? 'border-brand-300 bg-brand-50/50' : 'border-stone-200')"
              appReveal
              [attr.data-reveal-delay]="(i * 70) + 'ms'"
            >
              <h3>
                <button
                  type="button"
                  class="flex w-full items-center justify-between gap-4 px-5 py-4 text-start"
                  [attr.aria-expanded]="openIndex() === i"
                  [attr.aria-controls]="'faq-panel-' + i"
                  [attr.id]="'faq-button-' + i"
                  (click)="toggle(i)"
                >
                  <span class="text-sm sm:text-base font-semibold text-ink">{{ item.q }}</span>
                  <svg
                    lucideChevronDown
                    [size]="18"
                    class="shrink-0 text-brand-600 transition-transform duration-300"
                    [class.rotate-180]="openIndex() === i"
                    aria-hidden="true"
                  ></svg>
                </button>
              </h3>
              <div
                [id]="'faq-panel-' + i"
                role="region"
                [attr.aria-labelledby]="'faq-button-' + i"
                class="grid transition-[grid-template-rows] duration-300 ease-in-out"
                [class]="'grid transition-[grid-template-rows] duration-300 ease-in-out ' + (openIndex() === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')"
              >
                <div class="overflow-hidden">
                  <p class="px-5 pb-5 text-sm leading-relaxed text-ink/65">{{ item.a }}</p>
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
