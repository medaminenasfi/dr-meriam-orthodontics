import { Component, input } from '@angular/core';
import { RevealDirective } from '../directives/reveal.directive';

@Component({
  selector: 'app-section-heading',
  standalone: true,
  imports: [RevealDirective],
  template: `
    <div class="mb-12 lg:mb-16 max-w-2xl" appReveal>
      @if (label()) {
        <span class="section-label mb-4">{{ label() }}</span>
      }
      <h2 class="section-title text-balance">{{ title() }}</h2>
      @if (subtitle()) {
        <p class="mt-4 text-base sm:text-lg text-ink/60 leading-relaxed">{{ subtitle() }}</p>
      }
    </div>
  `,
})
export class SectionHeadingComponent {
  readonly label = input.required<string>();
  readonly title = input.required<string>();
  readonly subtitle = input<string>();
}
