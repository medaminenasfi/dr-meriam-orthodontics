import { Component, inject } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { LucideMapPin, LucidePhone, LucidePhoneCall, LucideMessageCircle, LucideNavigation } from '@lucide/angular';
import { LanguageService } from '../../core/services/language.service';
import { clinicConfig } from '../../core/config/clinic.config';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SectionHeadingComponent } from '../../shared/components/section-heading.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [LucideMapPin, LucidePhone, LucidePhoneCall, LucideMessageCircle, LucideNavigation, RevealDirective, SectionHeadingComponent],
  template: `
    <section id="contact" class="section-padding bg-white">
      <div class="container-site">
        <app-section-heading
          [label]="lang.t('contact.label')"
          [title]="lang.t('contact.title')"
          [subtitle]="lang.t('contact.subtitle')"
        />

        <div class="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <!-- Info -->
          <div class="min-w-0 space-y-4" appReveal>
            <div class="rounded-3xl bg-brand-950 p-7 text-brand-50">
              <p class="text-xs font-bold uppercase tracking-[0.2em] text-brand-300 mb-1">{{ lang.t('contact.doctorLabel') }}</p>
              <p class="font-display text-2xl font-semibold">{{ doctorName }}</p>
              <p class="text-sm text-brand-300 mt-1">{{ profession }}</p>
            </div>

            <div class="rounded-3xl border border-stone-200 bg-cream p-6 space-y-4">
              <div class="flex items-start gap-3">
                <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                  <svg lucideMapPin [size]="18" aria-hidden="true"></svg>
                </span>
                <div>
                  <p class="text-xs font-bold uppercase tracking-wider text-ink/50">{{ lang.t('contact.addressLabel') }}</p>
                  <p class="mt-1 text-sm leading-relaxed text-ink/75">{{ address }}</p>
                </div>
              </div>

              <div class="flex items-start gap-3">
                <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                  <svg lucidePhone [size]="18" aria-hidden="true"></svg>
                </span>
                <div>
                  <p class="text-xs font-bold uppercase tracking-wider text-ink/50">{{ lang.t('contact.phoneLabel') }}</p>
                  <a [href]="clinic.clinic.phoneMainHref" class="mt-1 inline-block text-sm font-semibold text-brand-800 hover:underline" dir="ltr">{{ clinic.clinic.phoneMain }}</a>
                </div>
              </div>

              <div class="flex items-start gap-3">
                <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
                  <svg lucidePhoneCall [size]="18" aria-hidden="true"></svg>
                </span>
                <div>
                  <p class="text-xs font-bold uppercase tracking-wider text-ink/50">{{ lang.t('contact.phone2Label') }}</p>
                  <a [href]="clinic.clinic.phoneSecondaryHref" class="mt-1 inline-block text-sm font-semibold text-brand-800 hover:underline" dir="ltr">{{ clinic.clinic.phoneSecondary }}</a>
                </div>
              </div>

              <div class="flex flex-wrap gap-3 pt-2">
                <a [href]="clinic.clinic.whatsappUrl" target="_blank" rel="noopener" class="btn-whatsapp !px-5 !py-2.5 whitespace-normal text-center">
                  <svg lucideMessageCircle [size]="17" aria-hidden="true"></svg>
                  {{ lang.t('contact.whatsappCta') }}
                </a>
                <a [href]="clinic.clinic.mapsUrl" target="_blank" rel="noopener" class="btn-secondary !px-5 !py-2.5 whitespace-normal text-center">
                  <svg lucideNavigation [size]="17" aria-hidden="true"></svg>
                  {{ lang.t('contact.directions') }}
                </a>
              </div>
            </div>
          </div>

          <!-- Map -->
          <div class="min-w-0 overflow-hidden rounded-3xl border border-stone-200 shadow-sm min-h-[380px]" appReveal [attr.data-reveal-delay]="'100ms'">
            <iframe
              [src]="mapSrc"
              class="h-full min-h-[380px] w-full"
              style="border:0"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              [attr.title]="doctorName"
              allowfullscreen
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ContactComponent {
  readonly lang = inject(LanguageService);
  readonly clinic = clinicConfig;
  private readonly sanitizer = inject(DomSanitizer);
  readonly mapSrc: SafeResourceUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
    clinicConfig.clinic.mapsEmbed
  );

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
