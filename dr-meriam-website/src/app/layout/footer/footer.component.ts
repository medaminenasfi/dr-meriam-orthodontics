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
      <div class="container-site flex flex-wrap items-center justify-center gap-x-2 gap-y-1.5 px-5 py-5 text-center text-xs sm:px-8 lg:px-12">
        <p>© {{ year }} {{ doctorName }}. {{ lang.t('footer.rights') }}</p>
        <span class="text-brand-400/50" aria-hidden="true">•</span>
        <a [href]="clinic.clinic.phoneMainHref" class="inline-flex items-center gap-1.5 transition-colors hover:text-white" dir="ltr">
          <svg lucidePhone [size]="14" class="shrink-0 text-brand-400" aria-hidden="true"></svg>
          {{ clinic.clinic.phoneMain }}
        </a>
        <span class="text-brand-400/50" aria-hidden="true">•</span>
        <a [href]="clinic.clinic.whatsappUrl" target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 transition-colors hover:text-white">
          <svg lucideMessageCircle [size]="14" class="shrink-0 text-brand-400" aria-hidden="true"></svg>
          WhatsApp
        </a>
        <span class="text-brand-400/50" aria-hidden="true">•</span>
        <span>{{ lang.lang() === 'ar' ? 'قابس، تونس' : 'Gabès, Tunisie' }}</span>
        <span class="text-brand-400/50" aria-hidden="true">•</span>
        <a
          href="https://mohamedamine-dev.onrender.com"
          target="_blank"
          rel="noopener"
          class="font-semibold text-brand-300/80 transition-colors hover:text-brand-200"
        >
          {{ lang.lang() === 'ar' ? 'صُمم وطُوِّر بواسطة' : lang.lang() === 'en' ? 'Designed & developed by' : 'Conçu & développé par' }} <span class="text-white">MA.dev</span>
        </a>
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
