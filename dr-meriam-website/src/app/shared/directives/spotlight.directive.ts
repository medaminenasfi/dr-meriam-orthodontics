import { Directive, ElementRef, inject } from '@angular/core';

/**
 * Tracks the pointer over the host and exposes it as `--mx` / `--my`,
 * which the `.spotlight` utility uses to paint a soft glow under the cursor.
 */
@Directive({
  selector: '[appSpotlight]',
  standalone: true,
  host: {
    class: 'spotlight',
    '(pointermove)': 'onMove($event)',
  },
})
export class SpotlightDirective {
  private readonly el = inject(ElementRef<HTMLElement>);

  onMove(event: PointerEvent): void {
    const host = this.el.nativeElement as HTMLElement;
    const rect = host.getBoundingClientRect();
    host.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    host.style.setProperty('--my', `${event.clientY - rect.top}px`);
  }
}
