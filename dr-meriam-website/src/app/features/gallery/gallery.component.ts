import { Component, inject, signal, HostListener } from '@angular/core';
import { LucideX } from '@lucide/angular';
import { LanguageService } from '../../core/services/language.service';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SectionHeadingComponent } from '../../shared/components/section-heading.component';

interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
}

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [LucideX, RevealDirective, SectionHeadingComponent],
  template: `
    <section id="cabinet" class="section-padding bg-cream">
      <div class="container-site">
        <app-section-heading
          [label]="lang.t('gallery.label')"
          [title]="lang.t('gallery.title')"
          [subtitle]="lang.t('gallery.subtitle')"
        />

        <ul class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          @for (item of items; track item.src; let i = $index) {
            <li
              appReveal="scale"
              [attr.data-reveal-delay]="(i * 100) + 'ms'"
              [class]="i === 0 ? 'sm:col-span-2' : ''"
            >
              <button
                type="button"
                (click)="open(item)"
                class="group relative block w-full overflow-hidden rounded-3xl bg-stone-200 text-start focus-visible:outline-2 focus-visible:outline-brand-600"
                [style.aspect-ratio]="i === 0 ? '2 / 1' : '4 / 3'"
                [attr.aria-label]="item.caption"
              >
                <img
                  [src]="item.src"
                  [alt]="item.alt"
                  class="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                  width="800"
                  height="600"
                />
                <span class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-950/70 to-transparent px-5 pb-4 pt-10 text-sm font-semibold text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  {{ item.caption }}
                </span>
              </button>
            </li>
          }
        </ul>
      </div>

      <!-- Lightbox -->
      @if (active(); as current) {
        <div
          class="fixed inset-0 z-[60] flex items-center justify-center bg-brand-950/90 p-4 backdrop-blur-sm animate-fade-in"
          role="dialog"
          aria-modal="true"
          [attr.aria-label]="current.caption"
          (click)="close()"
        >
          <button
            type="button"
            class="absolute top-5 end-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            (click)="close()"
            [attr.aria-label]="lang.t('gallery.lightboxClose')"
          >
            <svg lucideX [size]="22" aria-hidden="true"></svg>
          </button>
          <figure class="max-w-4xl w-full" (click)="$event.stopPropagation()">
            <img [src]="current.src" [alt]="current.alt" class="w-full rounded-2xl object-contain max-h-[80vh]" />
            <figcaption class="mt-4 text-center text-sm text-brand-100">{{ current.caption }}</figcaption>
          </figure>
        </div>
      }
    </section>
  `,
})
export class GalleryComponent {
  readonly lang = inject(LanguageService);
  readonly active = signal<GalleryItem | null>(null);

  get items(): GalleryItem[] {
    const n = this.lang.arrayLength('gallery.items');
    return Array.from({ length: n }, (_, i) => ({
      src: this.lang.tIdx('gallery.items', i, 'src'),
      alt: this.lang.tIdx('gallery.items', i, 'alt'),
      caption: this.lang.tIdx('gallery.items', i, 'caption'),
    }));
  }

  open(item: GalleryItem): void {
    this.active.set(item);
    document.body.style.overflow = 'hidden';
  }

  close(): void {
    this.active.set(null);
    document.body.style.overflow = '';
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.close();
  }
}
