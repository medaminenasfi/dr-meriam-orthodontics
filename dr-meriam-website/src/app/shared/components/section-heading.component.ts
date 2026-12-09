import { Component, computed, input } from '@angular/core';
import { RevealDirective } from '../directives/reveal.directive';

/**
 * Section heading shared by every page: a label with a self-drawing hairline,
 * a title whose words rise in once it scrolls into view, and an optional
 * split layout (title left, subtitle right) for wide sections.
 */
@Component({
  selector: 'app-section-heading',
  standalone: true,
  imports: [RevealDirective],
  template: `
    <div
      appReveal
      [class]="
        'mb-12 lg:mb-16 ' +
        (split() && subtitle() ? 'grid gap-6 lg:grid-cols-12 lg:items-end' : 'max-w-2xl') +
        (center() ? ' mx-auto text-center' : '')
      "
    >
      <div [class]="split() && subtitle() ? 'lg:col-span-7' : ''">
        @if (label()) {
          <span class="section-label" [class.text-brand-300]="inverse()" [class.justify-center]="center()">
            <span class="reveal-line h-px w-8" [class]="inverse() ? 'bg-brand-300' : 'bg-brand-600'" aria-hidden="true"></span>
            {{ label() }}
          </span>
        }
        <h2
          class="mt-5 text-balance tracking-[-0.01em]"
          [class]="size() === 'page' ? 'page-title' : 'section-title'"
          [class.!text-white]="inverse()"
        >
          @for (word of words(); track $index) {
            <span class="word-mask"><span class="word-in" [style.--i]="$index">{{ word }}</span></span>{{ ' ' }}
          }
        </h2>
      </div>
      @if (subtitle()) {
        <p
          class="text-base leading-relaxed sm:text-lg"
          [class]="
            (split() ? 'lg:col-span-5 lg:pb-2 ' : 'mt-5 ') +
            (inverse() ? 'text-brand-100/80' : 'text-ink/70')
          "
        >{{ subtitle() }}</p>
      }
    </div>
  `,
})
export class SectionHeadingComponent {
  readonly label = input.required<string>();
  readonly title = input.required<string>();
  readonly subtitle = input<string>();
  readonly tone = input<'default' | 'inverse'>('default');
  /** `page` makes the title larger: use it for the first heading of a route. */
  readonly size = input<'section' | 'page'>('section');
  /** Title and subtitle side by side on large screens. */
  readonly split = input(false);
  readonly center = input(false);

  readonly inverse = computed(() => this.tone() === 'inverse');
  readonly words = computed(() => this.title().split(/\s+/).filter(Boolean));
}
