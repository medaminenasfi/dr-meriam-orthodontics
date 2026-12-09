import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { AppointmentService, DEMO_SUBMIT_DELAY_MS, SubmitOutcome } from './appointment.service';
import { EmailService } from './email.service';
import { DemoService } from './demo.service';
import { AppointmentRequest } from '../models/appointment.model';

const request: AppointmentRequest = {
  fullName: 'Test Patient',
  phone: '29595314',
  patientCategory: 'adult',
  treatmentType: 'orthodontie-adulte',
  preferredDate: '2030-01-01',
  privacyAccepted: true,
};

describe('AppointmentService', () => {
  let email: jasmine.SpyObj<EmailService>;
  let service: AppointmentService;

  beforeEach(() => {
    email = jasmine.createSpyObj<EmailService>('EmailService', ['sendAppointmentRequest']);
    TestBed.configureTestingModule({ providers: [{ provide: EmailService, useValue: email }] });
    service = TestBed.inject(AppointmentService);
  });

  it('reports "sent" when the email is delivered', async () => {
    email.sendAppointmentRequest.and.resolveTo({ sent: true });
    expect(await service.submit(request)).toBe('sent');
    expect(service.submitting()).toBeFalse();
  });

  it('reports "not-configured" when no email channel exists', async () => {
    email.sendAppointmentRequest.and.resolveTo({ sent: false, reason: 'not-configured' });
    expect(await service.submit(request)).toBe('not-configured');
  });

  it('reports "error" when delivery fails or throws', async () => {
    email.sendAppointmentRequest.and.resolveTo({ sent: false, reason: 'error' });
    expect(await service.submit(request)).toBe('error');
    email.sendAppointmentRequest.and.rejectWith(new Error('network'));
    expect(await service.submit(request)).toBe('error');
    expect(service.submitting()).toBeFalse();
  });

  it('simulates the submission in demo mode without sending anything', fakeAsync(() => {
    (TestBed.inject(DemoService) as { enabled: boolean }).enabled = true;
    let outcome: SubmitOutcome | undefined;
    service.submit(request).then((o) => (outcome = o));
    expect(service.submitting()).toBeTrue();
    tick(DEMO_SUBMIT_DELAY_MS);
    expect(outcome).toBe('simulated');
    expect(email.sendAppointmentRequest).not.toHaveBeenCalled();
    expect(service.submitting()).toBeFalse();
  }));
});
