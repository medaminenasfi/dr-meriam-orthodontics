import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideCalendar, LucideHouse } from '@lucide/angular';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink, LucideCalendar, LucideHouse],
  template: `
    <section class="section-padding flex min-h-[70svh] items-center pt-32">
      <div class="container-site max-w-2xl text-center">
        <p class="section-label justify-center">{{ lang.t('notFound.label') }}</p>
        <h1 class="section-title mt-4 text-balance">{{ lang.t('notFound.title') }}</h1>
        <p class="mx-auto mt-5 max-w-lg text-base leading-relaxed text-ink/65">{{ lang.t('notFound.text') }}</p>
        <div class="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <a routerLink="/" class="btn-primary">
            <svg lucideHouse [size]="17" aria-hidden="true"></svg>
            {{ lang.t('notFound.home') }}
          </a>
          <a routerLink="/rendez-vous" class="btn-secondary">
            <svg lucideCalendar [size]="17" aria-hidden="true"></svg>
            {{ lang.t('notFound.appointment') }}
          </a>
        </div>
      </div>
    </section>
  `,
})
export class NotFoundComponent {
  readonly lang = inject(LanguageService);
}
