import { Component, inject } from '@angular/core';
import { LucideArrowRight, LucideArrowLeft } from '@lucide/angular';
import { LanguageService } from '../../core/services/language.service';
import { clinicConfig } from '../../core/config/clinic.config';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SectionHeadingComponent } from '../../shared/components/section-heading.component';

interface TreatmentItem {
  title: string;
  description: string;
  image: string;
  alt: string;
}

@Component({
  selector: 'app-treatments',
  standalone: true,
  imports: [LucideArrowRight, LucideArrowLeft, RevealDirective, SectionHeadingComponent],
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
                  width="600"
                  height="450"
                />
                <span class="absolute top-4 start-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-brand-800 font-display text-sm font-semibold shadow">
                  {{ i + 1 }}
                </span>
              </div>
              <div class="flex flex-1 flex-col p-6">
                <h3 class="font-display text-xl font-semibold text-ink">{{ item.title }}</h3>
                <p class="mt-3 flex-1 text-sm leading-relaxed text-ink/60">{{ item.description }}</p>
                <a
                  href="#rendez-vous"
                  class="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 transition-colors hover:text-brand-900"
                >
                  {{ lang.t('treatments.learnMore') }}
                  @if (lang.lang() === 'ar') {
                    <svg lucideArrowLeft [size]="15" aria-hidden="true" class="transition-transform group-hover:-translate-x-1"></svg>
                  } @else {
                    <svg lucideArrowRight [size]="15" aria-hidden="true" class="transition-transform group-hover:translate-x-1"></svg>
                  }
                </a>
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
      this.clinic.images.aligners,
      this.clinic.images.dentofacial,
    ];
    return Array.from({ length: n }, (_, i) => ({
      title: this.lang.tIdx('treatments.items', i, 'title'),
      description: this.lang.tIdx('treatments.items', i, 'description'),
      image: images[i] ?? this.clinic.images.child,
      alt: this.lang.tIdx('treatments.items', i, 'alt'),
    }));
  }
}
