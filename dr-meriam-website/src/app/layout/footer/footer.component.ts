import { Component, inject } from '@angular/core';
import { LucideMapPin, LucidePhone, LucidePhoneCall, LucideMessageCircle } from '@lucide/angular';
import { LanguageService } from '../../core/services/language.service';
import { clinicConfig } from '../../core/config/clinic.config';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [LucideMapPin, LucidePhone, LucidePhoneCall, LucideMessageCircle, RevealDirective],
  template: `
    <footer class="bg-brand-950 text-brand-100">
      <div class="container-site section-padding grid gap-12 lg:grid-cols-3" appReveal>
        <!-- Identity -->
        <div>
          <div class="flex items-center gap-3 mb-5">
            <span class="flex h-11 w-11 items-center justify-center rounded-full bg-brand-700 font-display text-lg font-semibold text-white">MN</span>
            <div>
              <p class="font-display text-lg font-semibold text-white">{{ doctorName }}</p>
              <p class="text-sm text-brand-300">{{ profession }}</p>
            </div>
          </div>
          <p class="text-sm leading-relaxed text-brand-200/80 max-w-xs">{{ lang.t('footer.tagline') }}</p>
        </div>

        <!-- Quick links -->
        <nav [attr.aria-label]="lang.t('footer.quickLinks')">
          <h3 class="text-xs font-bold uppercase tracking-[0.2em] text-brand-400 mb-4">{{ lang.t('footer.quickLinks') }}</h3>
          <ul class="space-y-2.5 text-sm">
            @for (link of links; track link.id) {
              <li>
                <a [href]="'#' + link.id" class="text-brand-200/80 hover:text-white transition-colors">
                  {{ lang.t(link.key) }}
                </a>
              </li>
            }
          </ul>
        </nav>

        <!-- Contact -->
        <div>
          <h3 class="text-xs font-bold uppercase tracking-[0.2em] text-brand-400 mb-4">{{ lang.t('footer.contactInfo') }}</h3>
          <ul class="space-y-3 text-sm text-brand-200/80">
            <li class="flex items-start gap-2.5">
              <svg lucideMapPin [size]="16" class="mt-0.5 shrink-0 text-brand-400" aria-hidden="true"></svg>
              <span>{{ address }}</span>
            </li>
            <li>
              <a [href]="clinic.clinic.phoneMainHref" class="inline-flex items-center gap-2.5 hover:text-white transition-colors">
                <svg lucidePhone [size]="16" class="shrink-0 text-brand-400" aria-hidden="true"></svg>
                <span dir="ltr">{{ clinic.clinic.phoneMain }}</span>
              </a>
            </li>
            <li>
              <a [href]="clinic.clinic.phoneSecondaryHref" class="inline-flex items-center gap-2.5 hover:text-white transition-colors">
                <svg lucidePhoneCall [size]="16" class="shrink-0 text-brand-400" aria-hidden="true"></svg>
                <span dir="ltr">{{ clinic.clinic.phoneSecondary }}</span>
              </a>
            </li>
            <li>
              <a [href]="clinic.clinic.whatsappUrl" target="_blank" rel="noopener" class="inline-flex items-center gap-2.5 hover:text-white transition-colors">
                <svg lucideMessageCircle [size]="16" class="shrink-0 text-brand-400" aria-hidden="true"></svg>
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div class="border-t border-brand-900">
        <div class="container-site flex flex-col sm:flex-row items-center justify-between gap-3 py-6 text-xs text-brand-300/70">
          <p>© {{ year }} {{ doctorName }}. {{ lang.t('footer.rights') }}</p>
          <p class="max-w-md text-center sm:text-end">{{ lang.t('footer.privacy') }}</p>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  readonly lang = inject(LanguageService);
  readonly clinic = clinicConfig;
  readonly year = new Date().getFullYear();

  readonly links = [
    { id: 'accueil', key: 'nav.home' },
    { id: 'docteur', key: 'nav.doctor' },
    { id: 'traitements', key: 'nav.treatments' },
    { id: 'aligneurs', key: 'nav.aligners' },
    { id: 'cabinet', key: 'nav.clinic' },
    { id: 'rendez-vous', key: 'nav.appointment' },
    { id: 'contact', key: 'nav.contact' },
    { id: 'faq', key: 'nav.faq' },
  ];

  get doctorName(): string {
    return this.lang.lang() === 'ar' ? clinicConfig.doctor.nameAr : clinicConfig.doctor.name;
  }

  get profession(): string {
    return this.lang.lang() === 'ar' ? clinicConfig.doctor.professionAr : clinicConfig.doctor.profession;
  }

  get address(): string {
    return this.lang.lang() === 'ar' ? clinicConfig.clinic.addressAr : clinicConfig.clinic.address;
  }
}
