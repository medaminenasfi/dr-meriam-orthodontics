import {
  Directive,
  ElementRef,
  inject,
  input,
  OnInit,
  OnDestroy,
} from '@angular/core';

/**
 * Adds `.is-visible` to the host element when it enters the viewport.
 * Variants: default (rise), `scale`, `clip` (image curtain), `blur` (focus pull).
 */
@Directive({
  selector: '[appReveal]',
  standalone: true,
})
export class RevealDirective implements OnInit, OnDestroy {
  private readonly el = inject(ElementRef<HTMLElement>);
  private observer?: IntersectionObserver;

  readonly appReveal = input<'' | 'scale' | 'clip' | 'blur'>(undefined, { alias: 'appReveal' });

  ngOnInit(): void {
    const el = this.el.nativeElement;
    const variant = this.appReveal();
    el.classList.add(variant ? `reveal-${variant}` : 'reveal');
    const delay = el.getAttribute('data-reveal-delay');
    if (delay) el.style.setProperty('--reveal-delay', delay);

    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-visible');
      return;
    }
    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            this.observer?.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    this.observer.observe(el);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
