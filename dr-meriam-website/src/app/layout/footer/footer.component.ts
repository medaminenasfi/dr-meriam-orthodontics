import { Component, inject } from '@angular/core';
import { LucidePhone, LucideMessageCircle } from '@lucide/angular';
import { LanguageService } from '../../core/services/language.service';
import { clinicConfig } from '../../core/config/clinic.config';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [LucidePhone, LucideMessageCircle],
  template: `
    <footer class="border-t border-brand-900 bg-brand-950 text-brand-200/80">
      <div class="container-site flex flex-col items-center justify-between gap-3 px-5 py-6 text-xs sm:flex-row sm:px-8 lg:px-12">
        <p class="text-center sm:text-start">© {{ year }} {{ doctorName }}. {{ lang.t('footer.rights') }}</p>

        <div class="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          <a [href]="clinic.clinic.phoneMainHref" class="inline-flex items-center gap-1.5 transition-colors hover:text-white" dir="ltr">
            <svg lucidePhone [size]="14" class="shrink-0 text-brand-400" aria-hidden="true"></svg>
            {{ clinic.clinic.phoneMain }}
          </a>
          <a [href]="clinic.clinic.whatsappUrl" target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 transition-colors hover:text-white">
            <svg lucideMessageCircle [size]="14" class="shrink-0 text-brand-400" aria-hidden="true"></svg>
            WhatsApp
          </a>
          <span class="hidden text-brand-400/50 md:inline" aria-hidden="true">•</span>
          <span class="hidden md:inline">{{ lang.lang() === 'ar' ? 'قابس، تونس' : 'Gabès, Tunisie' }}</span>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  readonly lang = inject(LanguageService);
  readonly clinic = clinicConfig;
  readonly year = new Date().getFullYear();

  get doctorName(): string {
    return this.lang.lang() === 'ar' ? clinicConfig.doctor.nameAr : clinicConfig.doctor.name;
  }
}
