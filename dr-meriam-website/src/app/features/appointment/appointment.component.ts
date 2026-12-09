import { Component, ElementRef, Injector, afterNextRender, computed, inject, signal, viewChild } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { LucideSend, LucideCheck, LucideAlertCircle, LucideMessageCircle, LucideRotateCcw, LucidePhone, LucidePhoneCall } from '@lucide/angular';
import { LanguageService } from '../../core/services/language.service';
import { clinicConfig } from '../../core/config/clinic.config';
import { AppointmentService, SubmitOutcome } from '../../core/services/appointment.service';
import { localIsoDate, notPastDate, tunisianPhone } from '../../core/validators/appointment.validators';
import { WhatsappService } from '../../core/services/whatsapp.service';
import { AppointmentRequest, FormStatus } from '../../core/models/appointment.model';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SectionHeadingComponent } from '../../shared/components/section-heading.component';
import { AmbientComponent } from '../../shared/components/ambient.component';

@Component({
  selector: 'app-appointment',
  standalone: true,
  imports: [ReactiveFormsModule, LucideSend, LucideCheck, LucideAlertCircle, LucideMessageCircle, LucideRotateCcw, LucidePhone, LucidePhoneCall, RevealDirective, SectionHeadingComponent, AmbientComponent],
  template: `
    <section id="rendez-vous" class="section-padding grain relative isolate overflow-hidden bg-cream">
      <app-ambient />
      <div class="container-site max-w-5xl">
        <app-section-heading
          size="page"
          [label]="lang.t('appointment.label')"
          [title]="lang.t('appointment.title')"
          [subtitle]="lang.t('appointment.subtitle')"
        />

        <div class="grid items-start gap-6 lg:grid-cols-[1.5fr_1fr]">
        <div class="min-w-0 rounded-[2rem] bg-white p-5 shadow-[0_40px_80px_-40px_rgb(14_32_29/0.3)] ring-1 ring-stone-200/70 sm:p-10" appReveal="blur">
          <p class="mb-8 flex items-start gap-3 rounded-2xl border-s-2 border-brand-400 bg-brand-50 px-4 py-3.5 text-sm text-ink/75">
            <svg lucideAlertCircle [size]="18" class="mt-0.5 shrink-0 text-brand-700" aria-hidden="true"></svg>
            {{ lang.t('appointment.note') }}
          </p>

          @switch (status()) {
            @case ('success') {
              <div class="py-10 text-center animate-scale-in" role="status" data-testid="appointment-result" [attr.data-outcome]="outcome()">
                <span class="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                  <svg lucideCheck [size]="30" aria-hidden="true"></svg>
                </span>
                <h3 #resultHeading tabindex="-1" class="font-display text-2xl font-semibold text-ink outline-none">{{ lang.t(resultTitleKey()) }}</h3>
                <p class="mt-3 text-sm leading-relaxed text-ink/65 max-w-md mx-auto">
                  {{ lang.t(resultTextKey()) }}
                </p>
                @if (outcome() === 'not-configured') {
                  <button type="button" (click)="sendViaWhatsapp()" class="btn-whatsapp mt-6">
                    <svg lucideMessageCircle [size]="18" aria-hidden="true"></svg>
                    {{ lang.t('appointment.whatsappCta') }}
                  </button>
                }
                <div class="mt-6">
                  <button type="button" (click)="reset()" class="btn-ghost text-sm">
                    <svg lucideRotateCcw [size]="16" aria-hidden="true"></svg>
                    {{ lang.t('appointment.newRequest') }}
                  </button>
                </div>
              </div>
            }
            @case ('error') {
              <div class="py-10 text-center animate-scale-in" role="alert" data-testid="appointment-result" data-outcome="error">
                <span class="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-red-600">
                  <svg lucideAlertCircle [size]="30" aria-hidden="true"></svg>
                </span>
                <h3 #resultHeading tabindex="-1" class="font-display text-2xl font-semibold text-ink outline-none">{{ lang.t('appointment.errorTitle') }}</h3>
                <p class="mt-3 text-sm leading-relaxed text-ink/65 max-w-md mx-auto">
                  {{ lang.t('appointment.errorText') }}
                </p>
                <div class="mt-6 flex flex-wrap justify-center gap-3">
                  <button type="button" (click)="status.set('idle')" class="btn-primary">
                    <svg lucideRotateCcw [size]="16" aria-hidden="true"></svg>
                    {{ lang.t('appointment.retry') }}
                  </button>
                  <button type="button" (click)="sendViaWhatsapp()" class="btn-whatsapp">
                    <svg lucideMessageCircle [size]="18" aria-hidden="true"></svg>
                    WhatsApp
                  </button>
                </div>
              </div>
            }
            @default {
              <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
                <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <!-- Full name -->
                  <div class="sm:col-span-2">
                    <label [for]="'fullName'" class="field-label">{{ lang.t('appointment.fields.fullName') }} *</label>
                    <input id="fullName" type="text" class="field" [class.field-error]="invalid('fullName')" [attr.aria-invalid]="invalid('fullName')" [attr.aria-describedby]="invalid('fullName') ? 'fullName-error' : null" aria-required="true" formControlName="fullName" [placeholder]="lang.t('appointment.placeholders.fullName')" autocomplete="name" />
                    @if (invalid('fullName')) {
                      <p id="fullName-error" class="field-error-text">{{ errorText('fullName') }}</p>
                    }
                  </div>

                  <!-- Phone -->
                  <div>
                    <label [for]="'phone'" class="field-label">{{ lang.t('appointment.fields.phone') }} *</label>
                    <input id="phone" type="tel" dir="ltr" class="field text-start" [class.field-error]="invalid('phone')" [attr.aria-invalid]="invalid('phone')" [attr.aria-describedby]="invalid('phone') ? 'phone-error' : null" aria-required="true" formControlName="phone" [placeholder]="lang.t('appointment.placeholders.phone')" autocomplete="tel" inputmode="tel" />
                    @if (invalid('phone')) {
                      <p id="phone-error" class="field-error-text">{{ errorText('phone') }}</p>
                    }
                  </div>

                  <!-- Patient category -->
                  <div>
                    <label [for]="'patientCategory'" class="field-label">{{ lang.t('appointment.fields.patientCategory') }} *</label>
                    <select id="patientCategory" class="field" formControlName="patientCategory">
                      <option value="child">{{ lang.t('appointment.options.child') }}</option>
                      <option value="adult">{{ lang.t('appointment.options.adult') }}</option>
                    </select>
                  </div>

                  <!-- Treatment -->
                  <div>
                    <label [for]="'treatmentType'" class="field-label">{{ lang.t('appointment.fields.treatment') }} *</label>
                    <select id="treatmentType" class="field" formControlName="treatmentType">
                      <option value="orthodontie-enfant">{{ lang.t('appointment.options.treatmentChild') }}</option>
                      <option value="orthodontie-adulte">{{ lang.t('appointment.options.treatmentAdult') }}</option>
                      <option value="orthodontie-invisible">{{ lang.t('appointment.options.treatmentInvisible') }}</option>
                      <option value="consultation-generale">{{ lang.t('appointment.options.treatmentGeneral') }}</option>
                    </select>
                  </div>

                  <!-- Date -->
                  <div>
                    <label [for]="'preferredDate'" class="field-label">{{ lang.t('appointment.fields.preferredDate') }} *</label>
                    <input id="preferredDate" type="date" dir="ltr" class="field" [class.field-error]="invalid('preferredDate')" [attr.aria-invalid]="invalid('preferredDate')" [attr.aria-describedby]="invalid('preferredDate') ? 'preferredDate-error' : null" aria-required="true" formControlName="preferredDate" [min]="today" />
                    @if (invalid('preferredDate')) {
                      <p id="preferredDate-error" class="field-error-text">{{ errorText('preferredDate') }}</p>
                    }
                  </div>

                  <!-- Message -->
                  <div class="sm:col-span-2">
                    <label [for]="'message'" class="field-label">{{ lang.t('appointment.fields.message') }}</label>
                    <textarea id="message" rows="4" class="field resize-y" formControlName="message" [placeholder]="lang.t('appointment.placeholders.message')"></textarea>
                  </div>

                  <!-- Privacy -->
                  <div class="sm:col-span-2">
                    <label class="flex items-start gap-3 cursor-pointer">
                      <input type="checkbox" class="mt-1 h-4 w-4 rounded border-stone-300 text-brand-700 focus:ring-brand-600" formControlName="privacyAccepted" [attr.aria-invalid]="invalid('privacyAccepted')" [attr.aria-describedby]="invalid('privacyAccepted') ? 'privacyAccepted-error' : null" />
                      <span class="text-sm text-ink/70">{{ lang.t('appointment.fields.privacy') }} *</span>
                    </label>
                    @if (invalid('privacyAccepted')) {
                      <p id="privacyAccepted-error" class="field-error-text">{{ errorText('privacyAccepted') }}</p>
                    }
                  </div>
                </div>

                <div class="mt-8 flex flex-col sm:flex-row items-center gap-4">
                  <button type="submit" class="btn-primary btn-shine w-full !py-3.5 sm:w-auto" [disabled]="status() === 'submitting'">
                    @if (status() === 'submitting') {
                      <span class="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true"></span>
                      {{ lang.t('appointment.submitting') }}
                    } @else {
                      <svg lucideSend [size]="17" aria-hidden="true"></svg>
                      {{ lang.t('appointment.submit') }}
                    }
                  </button>
                  <button type="button" (click)="sendViaWhatsapp()" class="btn-whatsapp w-full sm:w-auto">
                    <svg lucideMessageCircle [size]="18" aria-hidden="true"></svg>
                    WhatsApp
                  </button>
                </div>
              </form>
            }
          }
        </div>

        <!-- Aside -->
        <aside class="min-w-0 space-y-5" appReveal [attr.data-reveal-delay]="'120ms'">
          <div class="border-orbit rounded-[2rem] p-px">
            <div class="relative overflow-hidden rounded-[calc(2rem-1px)] bg-brand-950 p-7 text-brand-50">
              <span class="pointer-events-none absolute -end-16 -top-16 h-48 w-48 rounded-full bg-brand-500/20 blur-2xl" aria-hidden="true"></span>
              <p class="relative text-xs font-bold uppercase tracking-[0.2em] text-brand-300">{{ lang.t('appointment.asideTitle') }}</p>
              <div class="relative mt-4 flex items-center gap-4">
                <span class="h-14 w-14 shrink-0 overflow-hidden rounded-full ring-2 ring-brand-300/40">
                  <img [src]="clinicConfig.images.reception" alt="" class="h-full w-full scale-[1.9] object-cover object-[48%_24%]" loading="lazy" decoding="async" width="680" height="1020" />
                </span>
                <div class="min-w-0">
                  <p class="font-display text-xl font-semibold">{{ doctorName }}</p>
                  <p class="text-sm text-brand-200">{{ profession }}</p>
                </div>
              </div>
              <p class="relative mt-5 text-sm leading-relaxed text-brand-100/80">{{ lang.t('footer.tagline') }}</p>
            </div>
          </div>

          <div class="rounded-[2rem] bg-white p-6 ring-1 ring-stone-200/70">
            <p class="mb-4 text-xs font-bold uppercase tracking-wider text-ink/65">{{ lang.t('contact.phoneLabel') }}</p>
            <ul class="space-y-3 text-sm">
              <li>
                <a [href]="clinicConfig.clinic.phoneMainHref" class="flex items-center gap-2.5 py-1 font-semibold text-brand-800 hover:underline" dir="ltr">
                  <svg lucidePhone [size]="16" class="shrink-0 text-brand-600" aria-hidden="true"></svg>
                  {{ clinicConfig.clinic.phoneMain }}
                </a>
              </li>
              <li>
                <a [href]="clinicConfig.clinic.phoneSecondaryHref" class="flex items-center gap-2.5 py-1 font-semibold text-brand-800 hover:underline" dir="ltr">
                  <svg lucidePhoneCall [size]="16" class="shrink-0 text-brand-600" aria-hidden="true"></svg>
                  {{ clinicConfig.clinic.phoneSecondary }}
                </a>
              </li>
            </ul>
            <a [href]="clinicConfig.clinic.whatsappUrl" target="_blank" rel="noopener" class="btn-whatsapp mt-5 w-full !px-5 !py-2.5">
              <svg lucideMessageCircle [size]="17" aria-hidden="true"></svg>
              {{ lang.t('appointment.whatsappCta') }}
            </a>
          </div>
        </aside>
        </div>
      </div>
    </section>
  `,
})
export class AppointmentComponent {
  readonly lang = inject(LanguageService);
  readonly clinicConfig = clinicConfig;
  private readonly fb = inject(FormBuilder);
  private readonly appointment = inject(AppointmentService);
  private readonly whatsapp = inject(WhatsappService);

  readonly status = signal<FormStatus>('idle');
  readonly outcome = signal<Exclude<SubmitOutcome, 'error'> | null>(null);
  private readonly injector = inject(Injector);
  private readonly resultHeading = viewChild<ElementRef<HTMLElement>>('resultHeading');

  /** Local date, so the picker's minimum matches the validator in every time zone. */
  readonly today = localIsoDate();

  /** Only an email delivery is "sent"; otherwise the user still has a step to take. */
  readonly resultTitleKey = computed(() => {
    switch (this.outcome()) {
      case 'sent': return 'appointment.successTitle';
      case 'simulated': return 'appointment.demoTitle';
      default: return 'appointment.handoffTitle';
    }
  });

  readonly resultTextKey = computed(() => {
    switch (this.outcome()) {
      case 'sent': return 'appointment.successEmail';
      case 'simulated': return 'appointment.demoText';
      default: return 'appointment.successWhatsapp';
    }
  });

  get doctorName(): string {
    return this.lang.pick(clinicConfig.doctor.name);
  }

  get profession(): string {
    return this.lang.pick(clinicConfig.doctor.profession);
  }

  readonly form: FormGroup = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(120)]],
    phone: ['', [Validators.required, tunisianPhone]],
    patientCategory: ['adult', Validators.required],
    treatmentType: ['orthodontie-enfant', Validators.required],
    preferredDate: ['', [Validators.required, notPastDate]],
    message: ['', [Validators.maxLength(1000)]],
    privacyAccepted: [false, Validators.requiredTrue],
  });

  invalid(name: string): boolean {
    const c = this.form.get(name);
    return !!c && c.invalid && (c.touched || c.dirty);
  }

  errorText(name: string): string {
    const c = this.form.get(name);
    if (!c) return '';
    if (c.hasError('required') || c.hasError('requiredTrue')) return this.lang.t('appointment.errors.required');
    if (c.hasError('phone')) return this.lang.t('appointment.errors.phone');
    if (c.hasError('pastDate')) return this.lang.t('appointment.errors.datePast');
    if (c.hasError('minlength') || c.hasError('maxlength')) return this.lang.t('appointment.errors.required');
    return '';
  }

  async submit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.focusFirstInvalid();
      return;
    }
    this.status.set('submitting');
    const value = this.form.getRawValue() as AppointmentRequest;
    const result = await this.appointment.submit(value);
    if (result === 'error') {
      this.status.set('error');
    } else {
      this.outcome.set(result);
      this.status.set('success');
    }
    this.focusResult();
  }

  /** Moves focus to the result heading so screen-reader and keyboard users land on it. */
  private focusResult(): void {
    afterNextRender(() => this.resultHeading()?.nativeElement.focus(), { injector: this.injector });
  }

  private focusFirstInvalid(): void {
    const order = ['fullName', 'phone', 'preferredDate', 'privacyAccepted'];
    const first = order.find((name) => this.form.get(name)?.invalid);
    if (first === 'privacyAccepted') {
      document.querySelector<HTMLInputElement>('input[formcontrolname="privacyAccepted"]')?.focus();
    } else if (first) {
      document.getElementById(first)?.focus();
    }
  }

  sendViaWhatsapp(): void {
    if (this.form.valid || this.status() !== 'idle') {
      const value = this.form.getRawValue() as AppointmentRequest;
      if (value.fullName && value.phone) {
        this.whatsapp.openChat(value);
        return;
      }
    }
    this.whatsapp.openChat();
  }

  reset(): void {
    this.form.reset({
      fullName: '',
      phone: '',
      patientCategory: 'adult',
      treatmentType: 'orthodontie-enfant',
      preferredDate: '',
      message: '',
      privacyAccepted: false,
    });
    this.outcome.set(null);
    this.status.set('idle');
  }
}
