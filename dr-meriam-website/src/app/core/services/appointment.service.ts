import { Injectable, inject, signal } from '@angular/core';
import { AppointmentRequest } from '../models/appointment.model';
import { EmailService } from './email.service';
import { DemoService } from './demo.service';

/**
 * - `sent`: delivered by email (EmailJS configured)
 * - `not-configured`: no email channel; the user finishes the request on WhatsApp
 * - `simulated`: portfolio demo build, nothing was sent
 * - `error`: delivery failed
 */
export type SubmitOutcome = 'sent' | 'not-configured' | 'simulated' | 'error';

export const DEMO_SUBMIT_DELAY_MS = 900;

@Injectable({ providedIn: 'root' })
export class AppointmentService {
  private readonly email = inject(EmailService);
  private readonly demo = inject(DemoService);

  readonly submitting = signal(false);

  /** Delivers the appointment request when possible. Never throws. */
  async submit(request: AppointmentRequest): Promise<SubmitOutcome> {
    this.submitting.set(true);
    try {
      if (this.demo.enabled) {
        await new Promise((resolve) => setTimeout(resolve, DEMO_SUBMIT_DELAY_MS));
        return 'simulated';
      }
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
