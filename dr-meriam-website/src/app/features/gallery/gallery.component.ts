import { Component, ElementRef, computed, inject, isDevMode, signal, viewChild } from '@angular/core';
import { LucideChevronLeft, LucideChevronRight, LucideImagePlus, LucideMaximize2, LucideX } from '@lucide/angular';
import { LanguageService } from '../../core/services/language.service';
import { clinicConfig } from '../../core/config/clinic.config';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SectionHeadingComponent } from '../../shared/components/section-heading.component';
import { AmbientComponent } from '../../shared/components/ambient.component';

interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
}

interface GallerySlot {
  /** 1-based slot number, as in the clinic config. */
  slot: number;
  src: string | null;
  alt: string;
  caption: string;
  /** Position among real photos (for the lightbox), -1 for an empty slot. */
  photoIndex: number;
}

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [LucideX, LucideChevronLeft, LucideChevronRight, LucideImagePlus, LucideMaximize2, RevealDirective, SectionHeadingComponent, AmbientComponent],
  template: `
    <section id="cabinet" class="section-padding grain relative isolate overflow-hidden bg-cream">
      <app-ambient />
      <div class="container-site">
        <app-section-heading
          size="page"
          [split]="true"
          [label]="lang.t('gallery.label')"
          [title]="lang.t('gallery.title')"
          [subtitle]="lang.t('gallery.subtitle')"
        />

        <ul class="grid grid-flow-dense gap-5 sm:grid-cols-2 lg:grid-cols-3">
          @for (slot of slots(); track slot.slot; let i = $index) {
            <li appReveal="clip" [attr.data-reveal-delay]="(i % 3) * 140 + 'ms'" [class]="tileSpan(i)">
              @if (slot.src) {
                <button
                  type="button"
                  (click)="open(slot.photoIndex, $event)"
                  class="group relative block w-full overflow-hidden rounded-[2rem] bg-brand-100 text-start focus-visible:outline-2 focus-visible:outline-brand-600"
                  [class]="tileShape(i)"
                  [attr.aria-label]="slot.caption"
                  data-testid="gallery-item"
                >
                  <img
                    [src]="slot.src"
                    [alt]="slot.alt"
                    class="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                    width="800"
                    height="600"
                  />
                  <span class="absolute inset-0 bg-gradient-to-t from-brand-950/70 via-brand-950/5 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true"></span>
                  <!-- Caption: always visible (touch screens have no hover) -->
                  <span class="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 sm:inset-x-5 sm:bottom-5">
                    <span class="text-sm font-semibold text-white sm:text-base">{{ slot.caption }}</span>
                    <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/90 text-brand-800 shadow-lg transition-transform duration-500 group-hover:rotate-90 group-hover:scale-110" aria-hidden="true">
                      <svg lucideMaximize2 [size]="16"></svg>
                    </span>
                  </span>
                </button>
              } @else {
                <!-- Empty slot: only rendered during development -->
                <div
                  class="flex w-full flex-col items-center justify-center gap-3 rounded-[2rem] border-2 border-dashed border-brand-300 bg-white/60 p-6 text-center"
                  [class]="tileShape(i)"
                  data-testid="gallery-placeholder"
                >
                  <span class="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-100 text-brand-700" aria-hidden="true">
                    <svg lucideImagePlus [size]="22"></svg>
                  </span>
                  <span class="text-sm font-semibold text-brand-800">Photo {{ slot.slot }} — emplacement libre</span>
                  <span class="text-xs text-ink/65">clinic.config.ts → gallery[{{ slot.slot - 1 }}]</span>
                </div>
              }
            </li>
          }
        </ul>
      </div>

      <!-- Lightbox: native modal dialog (focus trap, Escape and top layer come from the browser) -->
      <dialog
        #lightbox
        class="lightbox"
        [attr.aria-label]="current()?.caption"
        (close)="onClosed()"
        (click)="onBackdropClick($event)"
        (keydown)="onKeydown($event)"
        data-testid="lightbox"
      >
        @if (current(); as item) {
          <figure class="relative m-0">
            <img [src]="item.src" [alt]="item.alt" class="mx-auto max-h-[78vh] w-auto max-w-full rounded-2xl object-contain" />
            <figcaption class="mt-4 text-center text-sm text-brand-100">
              {{ item.caption }}
              <span class="ms-2 text-brand-300/70" dir="ltr">{{ (index() ?? 0) + 1 }} / {{ items().length }}</span>
            </figcaption>
          </figure>
          @if (items().length > 1) {
            <button type="button" class="lightbox-nav start-2 sm:start-4" (click)="step(-1)" [attr.aria-label]="lang.t('gallery.previous')">
              <svg lucideChevronLeft [size]="22" class="rtl:-scale-x-100" aria-hidden="true"></svg>
            </button>
            <button type="button" class="lightbox-nav end-2 sm:end-4" (click)="step(1)" [attr.aria-label]="lang.t('gallery.next')">
              <svg lucideChevronRight [size]="22" class="rtl:-scale-x-100" aria-hidden="true"></svg>
            </button>
          }
        }
        <button
          type="button"
          class="absolute end-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
          (click)="close()"
          [attr.aria-label]="lang.t('gallery.lightboxClose')"
          autofocus
        >
          <svg lucideX [size]="22" aria-hidden="true"></svg>
        </button>
      </dialog>
    </section>
  `,
  styles: [`
    .lightbox {
      position: fixed;
      inset: 0;
      width: 100vw;
      max-width: 100vw;
      height: 100dvh;
      max-height: 100dvh;
      margin: 0;
      padding: 4.5rem 1rem 2rem;
      border: 0;
      background: rgb(14 32 29 / 0.92);
      display: none;
      align-items: center;
      justify-content: center;
    }
    .lightbox[open] { display: flex; }
    .lightbox::backdrop { background: transparent; }
    .lightbox-nav {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      display: flex;
      height: 2.75rem;
      width: 2.75rem;
      align-items: center;
      justify-content: center;
      border-radius: 9999px;
      background: rgb(255 255 255 / 0.12);
      color: white;
    }
    .lightbox-nav:hover { background: rgb(255 255 255 / 0.22); }
  `],
})
export class GalleryComponent {
  readonly lang = inject(LanguageService);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('lightbox');
  readonly index = signal<number | null>(null);
  private opener: HTMLElement | null = null;

  /** Empty slots are shown (as dashed frames) only while developing. */
  private readonly showEmptySlots = isDevMode();

  /** Grid slots: paths come from the clinic config; alt text and captions from i18n. */
  readonly slots = computed<GallerySlot[]>(() => {
    this.lang.lang();
    const n = Math.min(this.lang.arrayLength('gallery.items'), clinicConfig.gallery.length);
    const out: GallerySlot[] = [];
    let photo = 0;
    for (let i = 0; i < n; i++) {
      const src: string | null = clinicConfig.gallery[i];
      if (!src && !this.showEmptySlots) continue;
      out.push({
        slot: i + 1,
        src,
        alt: this.lang.tIdx('gallery.items', i, 'alt'),
        caption: this.lang.tIdx('gallery.items', i, 'caption'),
        photoIndex: src ? photo++ : -1,
      });
    }
    return out;
  });

  /** Real photos only: what the lightbox browses. */
  readonly items = computed<GalleryItem[]>(() =>
    this.slots()
      .filter((s): s is GallerySlot & { src: string } => !!s.src)
      .map(({ src, alt, caption }) => ({ src, alt, caption }))
  );

  /**
   * Bento rhythm, repeating every 9 tiles: a large tile (2×2), two stacked,
   * a row of three, then a mirrored large tile. Grid uses dense packing.
   */
  tileSpan(i: number): string {
    const k = i % 9;
    if (k === 0) return 'sm:col-span-2 lg:row-span-2';
    if (k === 7) return 'lg:col-span-2 lg:row-span-2';
    return '';
  }

  tileShape(i: number): string {
    const k = i % 9;
    if (k === 0) return 'aspect-[4/3] sm:aspect-[2/1] lg:aspect-auto lg:h-full';
    if (k === 7) return 'aspect-[4/3] lg:aspect-auto lg:h-full';
    return 'aspect-[4/3]';
  }

  readonly current = computed(() => {
    const i = this.index();
    return i === null ? null : this.items()[i] ?? null;
  });

  open(i: number, event?: Event): void {
    this.opener = (event?.currentTarget as HTMLElement) ?? null;
    this.index.set(i);
    const dialog = this.dialog().nativeElement;
    if (!dialog.open) dialog.showModal();
    document.body.style.overflow = 'hidden';
  }

  close(): void {
    const dialog = this.dialog().nativeElement;
    if (dialog.open) dialog.close();
  }

  step(delta: number): void {
    const n = this.items().length;
    const i = this.index();
    if (i === null || n === 0) return;
    this.index.set((i + delta + n) % n);
  }

  onClosed(): void {
    this.index.set(null);
    document.body.style.overflow = '';
    this.opener?.focus();
    this.opener = null;
  }

  /** A click on the dialog element itself (outside the image and buttons) closes it. */
  onBackdropClick(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) this.close();
  }

  onKeydown(event: KeyboardEvent): void {
    const rtl = this.lang.isRtl();
    if (event.key === 'ArrowRight') this.step(rtl ? -1 : 1);
    else if (event.key === 'ArrowLeft') this.step(rtl ? 1 : -1);
  }
}
