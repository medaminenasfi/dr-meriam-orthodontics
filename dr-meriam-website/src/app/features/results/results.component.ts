import { Component, inject, signal } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { clinicConfig } from '../../core/config/clinic.config';
import { DemoService } from '../../core/services/demo.service';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SectionHeadingComponent } from '../../shared/components/section-heading.component';
import { AmbientComponent } from '../../shared/components/ambient.component';

interface ResultCase {
  before: string;
  after: string;
  caption: string;
}

@Component({
  selector: 'app-results',
  standalone: true,
  imports: [RevealDirective, SectionHeadingComponent, AmbientComponent],
  template: `
    <section id="resultats" class="section-padding grain relative isolate overflow-hidden bg-cream">
      <app-ambient />
      <div class="container-site">
        <app-section-heading
          size="page"
          [split]="true"
          [label]="lang.t('results.label')"
          [title]="lang.t('results.title')"
          [subtitle]="lang.t('results.subtitle')"
        />

        @if (demo.enabled) {
          <p class="-mt-4 mb-8 inline-flex rounded-full bg-amber-100 px-4 py-1.5 text-xs font-semibold text-amber-900 ring-1 ring-amber-300" data-testid="illustrative-note">
            {{ lang.t('results.illustrativeNote') }}
          </p>
        }
        <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          @for (item of items; track item.caption; let i = $index) {
            <figure
              class="group relative m-0 flex flex-col overflow-hidden rounded-[2rem] bg-white p-2 ring-1 ring-stone-200/70 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand-950/10"
              appReveal
              [attr.data-reveal-delay]="(i % 3) * 110 + 'ms'"
            >
              <div class="relative aspect-[4/3] select-none overflow-hidden rounded-[1.6rem] sm:aspect-[16/10]" dir="ltr">
                <!-- After (full) -->
                <img
                  [src]="item.after"
                  [alt]="item.caption + ' — ' + lang.t('results.after')"
                  class="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  loading="lazy"
                  decoding="async"
                />
                <!-- Before (clipped) -->
                <img
                  [src]="item.before"
                  [alt]="item.caption + ' — ' + lang.t('results.before')"
                  class="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  [style.clip-path]="'inset(0 ' + (100 - pos(i)) + '% 0 0)'"
                  loading="lazy"
                  decoding="async"
                  aria-hidden="true"
                />

                <!-- Soft legibility gradients -->
                <div class="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-brand-950/30 to-transparent" aria-hidden="true"></div>

                <!-- Labels: physical left/right, matching the physical clip of the "before" image (also in RTL) -->
                <span class="absolute left-3 top-3 rounded-full bg-brand-950/85 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm">{{ lang.t('results.before') }}</span>
                <span class="absolute right-3 top-3 rounded-full bg-white/95 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-brand-800 shadow-sm">{{ lang.t('results.after') }}</span>

                <!-- Divider -->
                <div
                  class="pointer-events-none absolute inset-y-0 w-[3px] -translate-x-1/2 bg-white/90 shadow-[0_0_14px_rgba(0,0,0,0.4)]"
                  [style.left]="pos(i) + '%'"
                  aria-hidden="true"
                >
                  <span class="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-brand-800 shadow-xl ring-4 ring-white/40 transition-transform duration-200 group-hover:scale-105">
                    <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.5 7l-4.5 5 4.5 5M15.5 7l4.5 5-4.5 5"/></svg>
                  </span>
                </div>

                <!-- Interaction layer -->
                <div
                  class="absolute inset-0 cursor-ew-resize touch-pan-y"
                  role="slider"
                  tabindex="0"
                  [attr.aria-label]="item.caption"
                  [attr.aria-valuemin]="0"
                  [attr.aria-valuemax]="100"
                  [attr.aria-valuenow]="round(pos(i))"
                  [attr.aria-valuetext]="round(pos(i)) + '%'"
                  (pointerdown)="onPointerDown($event, i)"
                  (pointermove)="onPointerMove($event, i)"
                  (pointerup)="onPointerUp()"
                  (pointercancel)="onPointerUp()"
                  (keydown)="onKeydown($event, i)"
                ></div>
              </div>

              <!-- Caption bar -->
              <figcaption class="flex items-center justify-between gap-3 px-4 pb-3 pt-4">
                <span class="text-sm font-semibold leading-snug text-ink">{{ item.caption }}</span>
                <span class="shrink-0 font-display text-2xl font-medium text-brand-500 transition-colors duration-300 group-hover:text-brand-800" aria-hidden="true">{{ pad(i + 1) }}</span>
              </figcaption>
            </figure>
          }
        </div>
      </div>
    </section>
  `,
})
export class ResultsComponent {
  readonly lang = inject(LanguageService);
  readonly demo = inject(DemoService);
  private readonly positions = signal<number[]>([]);
  private dragIndex = -1;

  get items(): ResultCase[] {
    const n = this.lang.arrayLength('results.cases');
    const cases = clinicConfig.results;
    return Array.from({ length: Math.min(n, cases.length) }, (_, i) => ({
      before: cases[i].before,
      after: cases[i].after,
      caption: this.lang.tArr('results.cases', i),
    }));
  }

  pos(i: number): number {
    return this.positions()[i] ?? 50;
  }

  round(v: number): number {
    return Math.round(v);
  }

  pad(n: number): string {
    return String(n).padStart(2, '0');
  }

  private setPos(i: number, value: number): void {
    const next = [...this.positions()];
    while (next.length <= i) next.push(50);
    next[i] = Math.min(97, Math.max(3, value));
    this.positions.set(next);
  }

  private ratioFromEvent(e: PointerEvent, container: HTMLElement): number {
    const rect = container.getBoundingClientRect();
    return ((e.clientX - rect.left) / rect.width) * 100;
  }

  onPointerDown(e: PointerEvent, i: number): void {
    this.dragIndex = i;
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    const container = (e.currentTarget as HTMLElement).parentElement;
    if (container) this.setPos(i, this.ratioFromEvent(e, container));
  }

  onPointerMove(e: PointerEvent, i: number): void {
    if (this.dragIndex !== i) return;
    const container = (e.currentTarget as HTMLElement).parentElement;
    if (container) this.setPos(i, this.ratioFromEvent(e, container));
  }

  onPointerUp(): void {
    this.dragIndex = -1;
  }

  onKeydown(e: KeyboardEvent, i: number): void {
    const step = e.shiftKey ? 10 : 4;
    let next: number | null = null;
    if (e.key === 'ArrowLeft') next = this.pos(i) - step;
    else if (e.key === 'ArrowRight') next = this.pos(i) + step;
    else if (e.key === 'Home') next = 3;
    else if (e.key === 'End') next = 97;
    if (next !== null) {
      e.preventDefault();
      this.setPos(i, next);
    }
  }
}
