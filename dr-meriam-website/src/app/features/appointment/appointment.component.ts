import { Component, inject, signal, computed } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { LucideSend, LucideCheck, LucideAlertCircle, LucideMessageCircle, LucideRotateCcw } from '@lucide/angular';
import { LanguageService } from '../../core/services/language.service';
import { AppointmentService } from '../../core/services/appointment.service';
import { WhatsappService } from '../../core/services/whatsapp.service';
import { AppointmentRequest, FormStatus } from '../../core/models/appointment.model';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SectionHeadingComponent } from '../../shared/components/section-heading.component';

function tunisianPhone(control: AbstractControl): ValidationErrors | null {
  const raw = String(control.value ?? '').trim();
  if (!raw) return null; // required() handles empty
  const normalized = raw.replace(/[\s.\-()]/g, '');
  return /^(?:\+216|00216|0)?[2-9]\d{7}$/.test(normalized)
    ? null
    : { phone: true };
}

function notPastDate(control: AbstractControl): ValidationErrors | null {
  const value = control.value;
  if (!value) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const date = new Date(value);
  return date < today ? { pastDate: true } : null;
}

@Component({
  selector: 'app-appointment',
  standalone: true,
  imports: [ReactiveFormsModule, LucideSend, LucideCheck, LucideAlertCircle, LucideMessageCircle, LucideRotateCcw, RevealDirective, SectionHeadingComponent],
  template: `
    <section id="rendez-vous" class="section-padding bg-cream">
      <div class="container-site max-w-3xl">
        <app-section-heading
          [label]="lang.t('appointment.label')"
          [title]="lang.t('appointment.title')"
          [subtitle]="lang.t('appointment.subtitle')"
        />

        <div class="rounded-3xl bg-white p-6 sm:p-10 shadow-xl shadow-brand-950/5 ring-1 ring-stone-200/60" appReveal>
          <p class="mb-8 flex items-start gap-2.5 rounded-2xl bg-brand-50 border border-brand-100 px-4 py-3 text-sm text-ink/70">
            <svg lucideAlertCircle [size]="18" class="mt-0.5 shrink-0 text-brand-700" aria-hidden="true"></svg>
            {{ lang.t('appointment.note') }}
          </p>

          @switch (status()) {
            @case ('success') {
              <div class="py-10 text-center animate-scale-in">
                <span class="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                  <svg lucideCheck [size]="30" aria-hidden="true"></svg>
                </span>
                <h3 class="font-display text-2xl font-semibold text-ink">{{ lang.t('appointment.successTitle') }}</h3>
                <p class="mt-3 text-sm leading-relaxed text-ink/65 max-w-md mx-auto">
                  {{ outcome() === 'sent' ? lang.t('appointment.successEmail') : lang.t('appointment.successWhatsapp') }}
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
              <div class="py-10 text-center animate-scale-in">
                <span class="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-red-600">
                  <svg lucideAlertCircle [size]="30" aria-hidden="true"></svg>
                </span>
                <h3 class="font-display text-2xl font-semibold text-ink">{{ lang.t('appointment.errorTitle') }}</h3>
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
                <div class="grid gap-5 sm:grid-cols-2">
                  <!-- Full name -->
                  <div class="sm:col-span-2">
                    <label [for]="'fullName'" class="field-label">{{ lang.t('appointment.fields.fullName') }} *</label>
                    <input id="fullName" type="text" class="field" [class.field-error]="invalid('fullName')" formControlName="fullName" [placeholder]="lang.t('appointment.placeholders.fullName')" autocomplete="name" />
                    @if (invalid('fullName')) {
                      <p class="field-error-text">{{ errorText('fullName') }}</p>
                    }
                  </div>

                  <!-- Phone -->
                  <div>
                    <label [for]="'phone'" class="field-label">{{ lang.t('appointment.fields.phone') }} *</label>
                    <input id="phone" type="tel" dir="ltr" class="field text-start" [class.field-error]="invalid('phone')" formControlName="phone" [placeholder]="lang.t('appointment.placeholders.phone')" autocomplete="tel" inputmode="tel" />
                    @if (invalid('phone')) {
                      <p class="field-error-text">{{ errorText('phone') }}</p>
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
                    <input id="preferredDate" type="date" dir="ltr" class="field" [class.field-error]="invalid('preferredDate')" formControlName="preferredDate" [min]="today" />
                    @if (invalid('preferredDate')) {
                      <p class="field-error-text">{{ errorText('preferredDate') }}</p>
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
                      <input type="checkbox" class="mt-1 h-4 w-4 rounded border-stone-300 text-brand-700 focus:ring-brand-600" formControlName="privacyAccepted" />
                      <span class="text-sm text-ink/70">{{ lang.t('appointment.fields.privacy') }} *</span>
                    </label>
                    @if (invalid('privacyAccepted')) {
                      <p class="field-error-text">{{ errorText('privacyAccepted') }}</p>
                    }
                  </div>
                </div>

                <div class="mt-8 flex flex-col sm:flex-row items-center gap-4">
                  <button type="submit" class="btn-primary w-full sm:w-auto" [disabled]="status() === 'submitting'">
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
      </div>
    </section>
  `,
})
export class AppointmentComponent {
  readonly lang = inject(LanguageService);
  private readonly fb = inject(FormBuilder);
  private readonly appointment = inject(AppointmentService);
  private readonly whatsapp = inject(WhatsappService);

  readonly status = signal<FormStatus>('idle');
  readonly outcome = signal<'sent' | 'not-configured' | null>(null);

  readonly today = new Date().toISOString().split('T')[0];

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
      return;
    }
    this.status.set('submitting');
    const value = this.form.getRawValue() as AppointmentRequest;
    const result = await this.appointment.submit(value);
    if (result === 'error') {
      this.status.set('error');
      return;
    }
    this.outcome.set(result);
    this.status.set('success');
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
