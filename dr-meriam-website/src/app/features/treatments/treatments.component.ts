import { Component, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { clinicConfig } from '../../core/config/clinic.config';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SectionHeadingComponent } from '../../shared/components/section-heading.component';
import { SpotlightDirective } from '../../shared/directives/spotlight.directive';
import { AmbientComponent } from '../../shared/components/ambient.component';

interface TreatmentItem {
  title: string;
  tag: string;
  description: string;
  image: string;
  alt: string;
}

@Component({
  selector: 'app-treatments',
  standalone: true,
  imports: [RevealDirective, SpotlightDirective, SectionHeadingComponent, AmbientComponent],
  template: `
    <section id="traitements" class="section-padding grain relative isolate overflow-hidden bg-cream">
      <app-ambient />
      <div class="container-site">
        <app-section-heading
          size="page"
          [split]="true"
          [label]="lang.t('treatments.label')"
          [title]="lang.t('treatments.title')"
          [subtitle]="lang.t('treatments.subtitle')"
        />

        <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          @for (item of items; track item.title; let i = $index) {
            <article
              appSpotlight
              appReveal
              [attr.data-reveal-delay]="(i * 110) + 'ms'"
              class="group flex flex-col overflow-hidden rounded-[2rem] bg-white p-2 ring-1 ring-stone-200/70 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-brand-950/10"
            >
              <div class="relative aspect-[4/3] overflow-hidden rounded-[1.6rem] bg-brand-50" appReveal="clip" [attr.data-reveal-delay]="(i * 110 + 100) + 'ms'">
                <img
                  [src]="item.image"
                  [alt]="item.alt"
                  class="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                  width="600"
                  height="450"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-brand-950/45 via-transparent to-transparent" aria-hidden="true"></div>
                <span class="absolute bottom-3 start-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-800 shadow-sm backdrop-blur">
                  {{ item.tag }}
                </span>
              </div>
              <div class="flex flex-1 flex-col px-4 pb-5 pt-5 sm:px-5">
                <div class="flex items-baseline justify-between gap-3">
                  <h3 class="font-display text-xl font-semibold leading-snug text-ink">{{ item.title }}</h3>
                  <span class="font-display text-2xl font-medium text-brand-500" aria-hidden="true">{{ pad(i + 1) }}</span>
                </div>
                <span class="reveal-line mt-4 block h-px w-full bg-brand-200" aria-hidden="true"></span>
                <p class="mt-4 flex-1 text-sm leading-relaxed text-ink/70">{{ item.description }}</p>
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class TreatmentsComponent {
  readonly lang = inject(LanguageService);
  private readonly clinic = clinicConfig;

  pad(n: number): string {
    return String(n).padStart(2, '0');
  }

  get items(): TreatmentItem[] {
    const n = this.lang.arrayLength('treatments.items');
    const images = [
      this.clinic.images.child,
      this.clinic.images.adult,
      this.clinic.images.invisible,
      this.clinic.images.dentofacial,
    ];
    return Array.from({ length: n }, (_, i) => ({
      title: this.lang.tIdx('treatments.items', i, 'title'),
      tag: this.lang.tIdx('treatments.items', i, 'tag'),
      description: this.lang.tIdx('treatments.items', i, 'description'),
      image: images[i] ?? this.clinic.images.child,
      alt: this.lang.tIdx('treatments.items', i, 'alt'),
    }));
  }
}
