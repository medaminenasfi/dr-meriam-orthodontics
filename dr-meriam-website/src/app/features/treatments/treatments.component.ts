import { Component, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { clinicConfig } from '../../core/config/clinic.config';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SectionHeadingComponent } from '../../shared/components/section-heading.component';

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
  imports: [RevealDirective, SectionHeadingComponent],
  template: `
    <section id="traitements" class="section-padding bg-cream">
      <div class="container-site">
        <app-section-heading
          [label]="lang.t('treatments.label')"
          [title]="lang.t('treatments.title')"
          [subtitle]="lang.t('treatments.subtitle')"
        />

        <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          @for (item of items; track item.title; let i = $index) {
            <article
              class="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-stone-200/60 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-brand-950/10"
              appReveal
              [attr.data-reveal-delay]="(i * 90) + 'ms'"
            >
              <div class="relative aspect-[4/3] overflow-hidden">
                <img
                  [src]="item.image"
                  [alt]="item.alt"
                  class="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                  width="600"
                  height="450"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-brand-950/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true"></div>
                <span class="absolute top-4 start-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-brand-800 font-display text-sm font-semibold shadow">
                  {{ i + 1 }}
                </span>
                <span class="absolute top-4 end-4 rounded-full bg-brand-950/80 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                  {{ item.tag }}
                </span>
              </div>
              <div class="flex flex-1 flex-col p-6">
                <h3 class="font-display text-xl font-semibold text-ink">{{ item.title }}</h3>
                <p class="mt-3 flex-1 text-sm leading-relaxed text-ink/60">{{ item.description }}</p>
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
