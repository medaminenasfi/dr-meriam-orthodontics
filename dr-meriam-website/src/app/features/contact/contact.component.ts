import { Component, inject } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { LucideMapPin, LucidePhone, LucidePhoneCall, LucideMessageCircle, LucideNavigation } from '@lucide/angular';
import { LanguageService } from '../../core/services/language.service';
import { clinicConfig } from '../../core/config/clinic.config';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SectionHeadingComponent } from '../../shared/components/section-heading.component';
import { SpotlightDirective } from '../../shared/directives/spotlight.directive';
import { AmbientComponent } from '../../shared/components/ambient.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [LucideMapPin, LucidePhone, LucidePhoneCall, LucideMessageCircle, LucideNavigation, RevealDirective, SpotlightDirective, SectionHeadingComponent, AmbientComponent],
  template: `
    <section id="contact" class="section-padding grain relative isolate overflow-hidden bg-cream">
      <app-ambient />
      <div class="container-site">
        <app-section-heading
          size="page"
          [split]="true"
          [label]="lang.t('contact.label')"
          [title]="lang.t('contact.title')"
          [subtitle]="lang.t('contact.subtitle')"
        />

        <div class="grid gap-5 lg:grid-cols-12">
          <!-- Info -->
          <div class="min-w-0 space-y-5 lg:col-span-5" appReveal>
            <div class="border-orbit rounded-[2rem] p-px">
              <div class="relative flex items-center gap-5 overflow-hidden rounded-[calc(2rem-1px)] bg-brand-950 p-6 text-brand-50 sm:p-7">
                <span class="pointer-events-none absolute -end-16 -top-16 h-48 w-48 rounded-full bg-brand-500/20 blur-2xl" aria-hidden="true"></span>
                <span class="relative h-16 w-16 shrink-0 overflow-hidden rounded-full ring-2 ring-brand-300/40">
                  <img [src]="clinic.images.reception" alt="" class="h-full w-full scale-[1.9] object-cover object-[48%_24%]" loading="lazy" decoding="async" width="680" height="1020" />
                </span>
                <div class="relative min-w-0">
                  <p class="mb-1 text-xs font-bold uppercase tracking-[0.2em] text-brand-300">{{ lang.t('contact.doctorLabel') }}</p>
                  <p class="font-display text-xl font-semibold sm:text-2xl">{{ doctorName }}</p>
                  <p class="mt-0.5 text-sm text-brand-200">{{ profession }}</p>
                </div>
              </div>
            </div>

            <div class="space-y-1 rounded-[2rem] bg-white/70 p-3 ring-1 ring-stone-200/70 backdrop-blur sm:p-4">
              <div appSpotlight class="flex items-start gap-4 rounded-2xl p-3 transition-colors duration-300 hover:bg-white">
                <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-700 to-brand-950 text-brand-100 shadow-md shadow-brand-950/20" aria-hidden="true">
                  <svg lucideMapPin [size]="18" aria-hidden="true"></svg>
                </span>
                <div>
                  <p class="text-xs font-bold uppercase tracking-wider text-ink/65">{{ lang.t('contact.addressLabel') }}</p>
                  <p class="mt-1 text-sm leading-relaxed text-ink/75">{{ address }}</p>
                </div>
              </div>

              <div appSpotlight class="flex items-start gap-4 rounded-2xl p-3 transition-colors duration-300 hover:bg-white">
                <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-700 to-brand-950 text-brand-100 shadow-md shadow-brand-950/20" aria-hidden="true">
                  <svg lucidePhone [size]="18" aria-hidden="true"></svg>
                </span>
                <div>
                  <p class="text-xs font-bold uppercase tracking-wider text-ink/65">{{ lang.t('contact.phoneLabel') }}</p>
                  <a [href]="clinic.clinic.phoneMainHref" class="inline-block py-1 text-sm font-semibold text-brand-800 hover:underline" dir="ltr">{{ clinic.clinic.phoneMain }}</a>
                </div>
              </div>

              <div appSpotlight class="flex items-start gap-4 rounded-2xl p-3 transition-colors duration-300 hover:bg-white">
                <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-700 to-brand-950 text-brand-100 shadow-md shadow-brand-950/20" aria-hidden="true">
                  <svg lucidePhoneCall [size]="18" aria-hidden="true"></svg>
                </span>
                <div>
                  <p class="text-xs font-bold uppercase tracking-wider text-ink/65">{{ lang.t('contact.phone2Label') }}</p>
                  <a [href]="clinic.clinic.phoneSecondaryHref" class="inline-block py-1 text-sm font-semibold text-brand-800 hover:underline" dir="ltr">{{ clinic.clinic.phoneSecondary }}</a>
                </div>
              </div>

              <div class="flex flex-col gap-3 p-3 pt-4 sm:flex-row sm:flex-wrap">
                <a [href]="clinic.clinic.whatsappUrl" target="_blank" rel="noopener" class="btn-whatsapp btn-shine !px-5 !py-3 whitespace-normal text-center">
                  <svg lucideMessageCircle [size]="17" aria-hidden="true"></svg>
                  {{ lang.t('contact.whatsappCta') }}
                </a>
                <a [href]="clinic.clinic.mapsUrl" target="_blank" rel="noopener" class="btn bg-white !px-5 !py-3 text-ink ring-1 ring-stone-300/80 whitespace-normal text-center hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-950/10">
                  <svg lucideNavigation [size]="17" aria-hidden="true"></svg>
                  {{ lang.t('contact.directions') }}
                </a>
              </div>
            </div>
          </div>

          <!-- Map -->
          <div class="min-w-0 overflow-hidden rounded-[2rem] bg-brand-50 p-2 ring-1 ring-stone-200/70 shadow-[0_40px_80px_-40px_rgb(14_32_29/0.35)] lg:col-span-7" appReveal [attr.data-reveal-delay]="'120ms'">
            <iframe
              [src]="mapSrc"
              class="block h-full min-h-[320px] w-full rounded-[1.6rem] sm:min-h-[420px]"
              style="border:0"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              [attr.title]="lang.t('alts.map')"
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
    return this.lang.pick(clinicConfig.doctor.name);
  }

  get profession(): string {
    return this.lang.pick(clinicConfig.doctor.profession);
  }

  get address(): string {
    return this.lang.pick(clinicConfig.clinic.address);
  }
}
