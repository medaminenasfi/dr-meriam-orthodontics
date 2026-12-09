import { Component, input } from '@angular/core';

/**
 * Decorative backdrop shared by page sections: two slowly drifting blobs and
 * a faint grid fading out from the top. Place it inside a `relative isolate
 * overflow-hidden` section.
 */
@Component({
  selector: 'app-ambient',
  standalone: true,
  host: { class: 'pointer-events-none absolute inset-0 -z-10', 'aria-hidden': 'true' },
  template: `
    <div class="absolute -top-40 end-[-8%] h-[520px] w-[520px] max-w-[90vw] animate-drift rounded-full blur-3xl" [class]="dark() ? 'bg-brand-800/40' : 'bg-brand-200/45'"></div>
    <div class="absolute bottom-[-20%] start-[-12%] h-[460px] w-[460px] max-w-[90vw] animate-drift-alt rounded-full blur-3xl" [class]="dark() ? 'bg-brand-900/60' : 'bg-brand-100/80'"></div>
    @if (!dark()) {
      <div class="absolute inset-x-0 top-0 h-[560px] opacity-[0.35] [background-image:linear-gradient(to_right,rgb(58_107_96/0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgb(58_107_96/0.08)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_60%_70%_at_50%_0%,black,transparent)]"></div>
    }
  `,
})
export class AmbientComponent {
  readonly dark = input(false);
}
