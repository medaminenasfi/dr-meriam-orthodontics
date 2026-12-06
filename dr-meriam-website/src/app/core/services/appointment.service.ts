import { Injectable, inject, signal } from '@angular/core';
import { AppointmentRequest } from '../models/appointment.model';
import { EmailService } from './email.service';

export type SubmitOutcome = 'sent' | 'not-configured' | 'error';

@Injectable({ providedIn: 'root' })
export class AppointmentService {
  private readonly email = inject(EmailService);

  readonly submitting = signal(false);

  /**
   * Attempts to deliver the appointment request by email when EmailJS is
   * configured. Returns 'not-configured' when no credentials exist so the
   * caller can offer the WhatsApp fallback. Never throws.
   */
  async submit(request: AppointmentRequest): Promise<SubmitOutcome> {
    this.submitting.set(true);
    try {
      const result = await this.email.sendAppointmentRequest(request);
      if (result.sent) return 'sent';
      return result.reason === 'error' ? 'error' : 'not-configured';
    } catch {
      return 'error';
    } finally {
      this.submitting.set(false);
    }
  }
}
