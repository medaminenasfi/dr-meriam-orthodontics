import { Component, inject } from '@angular/core';
import { LucideDynamicIcon } from '@lucide/angular';
import { LanguageService } from '../../core/services/language.service';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SectionHeadingComponent } from '../../shared/components/section-heading.component';

@Component({
  selector: 'app-ages',
  standalone: true,
  imports: [LucideDynamicIcon, RevealDirective, SectionHeadingComponent],
  template: `
    <section id="quand-consulter" class="section-padding bg-white">
      <div class="container-site">
        <app-section-heading
          [label]="lang.t('ages.label')"
          [title]="lang.t('ages.title')"
          [subtitle]="lang.t('ages.subtitle')"
        />

        <div class="grid gap-6 md:grid-cols-3">
          @for (a of ages; track a.title; let i = $index) {
            <article
              class="group rounded-3xl bg-cream p-7 ring-1 ring-stone-200/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-950/5"
              appReveal
              [attr.data-reveal-delay]="(i * 100) + 'ms'"
            >
              <span class="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-800 text-brand-200 transition-colors duration-300 group-hover:bg-brand-600">
                <svg [lucideIcon]="a.icon" [size]="22" aria-hidden="true"></svg>
              </span>
              <h3 class="mt-5 font-display text-xl font-semibold text-ink">{{ a.title }}</h3>
              <p class="mt-3 text-sm leading-relaxed text-ink/65">{{ a.text }}</p>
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
