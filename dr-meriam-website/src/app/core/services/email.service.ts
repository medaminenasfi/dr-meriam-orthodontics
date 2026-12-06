import { Injectable, inject } from '@angular/core';
import emailjs from '@emailjs/browser';
import { AppointmentRequest } from '../models/appointment.model';
import { LanguageService } from './language.service';
import { environment } from '../../../environments/environment';

export interface EmailResult {
  sent: boolean;
  reason?: 'not-configured' | 'error';
}

@Injectable({ providedIn: 'root' })
export class EmailService {
  private readonly lang = inject(LanguageService);

  get isConfigured(): boolean {
    const e = environment.emailjs;
    return Boolean(e.publicKey && e.serviceId && e.templateId);
  }

  async sendAppointmentRequest(request: AppointmentRequest): Promise<EmailResult> {
    if (!this.isConfigured) {
      return { sent: false, reason: 'not-configured' };
    }
    const e = environment.emailjs;
    try {
      await emailjs.send(
        e.serviceId,
        e.templateId,
        {
          from_name: request.fullName,
          reply_to: request.phone,
          patient_category: request.patientCategory,
          treatment_type: request.treatmentType,
          preferred_date: request.preferredDate,
          message: request.message ?? '',
          language: this.lang.lang(),
        },
        { publicKey: e.publicKey }
      );
      return { sent: true };
    } catch {
      return { sent: false, reason: 'error' };
    }
  }
}
