import { Component, inject } from '@angular/core';
import { LucideCalendar, LucideDynamicIcon, LucideScanLine } from '@lucide/angular';
import { LanguageService } from '../../core/services/language.service';
import { clinicConfig } from '../../core/config/clinic.config';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SectionHeadingComponent } from '../../shared/components/section-heading.component';

@Component({
  selector: 'app-aligners',
  standalone: true,
  imports: [LucideCalendar, LucideDynamicIcon, LucideScanLine, RevealDirective, SectionHeadingComponent],
  template: `
    <section id="aligneurs" class="section-padding bg-brand-950 text-brand-50 relative overflow-hidden">
      <div class="pointer-events-none absolute inset-0" aria-hidden="true">
        <div class="absolute -top-40 end-0 h-[420px] w-[420px] rounded-full bg-brand-800/40 blur-3xl"></div>
        <div class="absolute -bottom-32 -start-32 h-[380px] w-[380px] rounded-full bg-brand-900/50 blur-3xl"></div>
      </div>

      <div class="container-site relative grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <!-- Image -->
        <div class="relative order-2 lg:order-1" appReveal="scale">
          <div class="relative overflow-hidden rounded-[2rem] aspect-[4/3] shadow-2xl shadow-black/30 ring-1 ring-white/10">
            <img
              [src]="clinic.images.clearAligners"
              alt="Aligneurs dentaires transparents"
              class="h-full w-full object-cover"
              loading="lazy"
              decoding="async"
              width="800"
              height="600"
            />
          </div>
          <div class="absolute -top-5 end-6 flex animate-float items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-brand-800 shadow-xl sm:end-8" style="animation-delay: 1.2s">
            <svg lucideScanLine [size]="15" aria-hidden="true" class="text-brand-600"></svg>
            {{ lang.t('aligners.scanBadge') }}
          </div>
          <div class="absolute -bottom-6 start-6 animate-float rounded-2xl bg-white px-5 py-4 text-ink shadow-xl max-w-[240px]" style="animation-delay: 0.6s">
            <p class="text-xs font-bold uppercase tracking-wider text-brand-600">{{ lang.t('aligners.label') }}</p>
            <p class="mt-1 text-sm font-semibold leading-snug">{{ lang.t('aligners.title') }}</p>
          </div>
        </div>

        <!-- Content -->
        <div class="order-1 lg:order-2">
          <app-section-heading
            [label]="lang.t('aligners.label')"
            [title]="lang.t('aligners.title')"
            [subtitle]="lang.t('aligners.intro')"
            tone="inverse"
          />

          <ul class="mt-2 grid gap-4 sm:grid-cols-2">
            @for (point of points; track point.title; let i = $index) {
              <li
                class="group rounded-2xl border border-brand-800/60 bg-brand-900/40 p-5 backdrop-blur-sm transition-colors duration-300 hover:border-brand-600/60 hover:bg-brand-900/70"
                appReveal
                [attr.data-reveal-delay]="(i * 80) + 'ms'"
              >
                <span class="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-800/70 text-brand-300 transition-colors duration-300 group-hover:bg-brand-700 group-hover:text-white">
                  <svg [lucideIcon]="point.icon" [size]="19" aria-hidden="true"></svg>
                </span>
                <p class="text-sm font-bold text-brand-300">{{ point.title }}</p>
                <p class="mt-1.5 text-sm leading-relaxed text-brand-100/70">{{ point.description }}</p>
              </li>
            }
          </ul>

          <!-- How it works -->
          <div class="mt-10" appReveal>
            <p class="text-xs font-bold uppercase tracking-[0.2em] text-brand-400 mb-5">{{ lang.t('aligners.howLabel') }}</p>
            <ol class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              @for (step of howSteps; track step.title; let i = $index) {
                <li
                  class="relative rounded-2xl border border-brand-800/50 bg-brand-900/30 px-4 py-4"
                  appReveal
                  [attr.data-reveal-delay]="(i * 90) + 'ms'"
                >
                  <span class="font-display text-2xl font-medium text-brand-500">{{ pad(i + 1) }}</span>
                  <p class="mt-1.5 text-sm font-bold text-brand-100">{{ step.title }}</p>
                  <p class="mt-1 text-xs leading-relaxed text-brand-200/60">{{ step.description }}</p>
                </li>
              }
            </ol>
          </div>

          <p class="mt-8 rounded-2xl border border-brand-700/50 bg-brand-900/50 px-5 py-4 text-sm leading-relaxed text-brand-200/80" appReveal>
            {{ lang.t('aligners.note') }}
          </p>

          <div class="mt-8" appReveal>
            <a href="#rendez-vous" class="btn-primary">
              <svg lucideCalendar [size]="18" aria-hidden="true"></svg>
              {{ lang.t('aligners.cta') }}
            </a>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class AlignersComponent {
  readonly lang = inject(LanguageService);
  readonly clinic = clinicConfig;

  private readonly pointIcons = ['eye', 'repeat', 'smile', 'ruler'];

  get points(): { title: string; description: string; icon: string }[] {
    const n = this.lang.arrayLength('aligners.points');
    return Array.from({ length: n }, (_, i) => ({
      title: this.lang.tIdx('aligners.points', i, 'title'),
      description: this.lang.tIdx('aligners.points', i, 'description'),
      icon: this.pointIcons[i] ?? 'sparkles',
    }));
  }

  get howSteps(): { title: string; description: string }[] {
    const n = this.lang.arrayLength('aligners.how');
    return Array.from({ length: n }, (_, i) => ({
      title: this.lang.tIdx('aligners.how', i, 'title'),
      description: this.lang.tIdx('aligners.how', i, 'description'),
    }));
  }

  pad(n: number): string {
    return String(n).padStart(2, '0');
  }
}
