import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { AppointmentComponent } from './appointment.component';
import { EmailService } from '../../core/services/email.service';
import { WhatsappService } from '../../core/services/whatsapp.service';
import { localIsoDate } from '../../core/validators/appointment.validators';
import { initLanguage } from '../../../testing/i18n-testing';

describe('AppointmentComponent', () => {
  let fixture: ComponentFixture<AppointmentComponent>;
  let el: HTMLElement;
  let email: jasmine.SpyObj<EmailService>;

  const tomorrow = () => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return localIsoDate(d);
  };

  function type(id: string, value: string): void {
    const input = el.querySelector<HTMLInputElement>(`#${id}`)!;
    input.value = value;
    input.dispatchEvent(new Event('input'));
  }

  function fillValidForm(): void {
    type('fullName', 'Amel Ben Salah');
    type('phone', '29 595 314');
    type('preferredDate', tomorrow());
    const privacy = el.querySelector<HTMLInputElement>('input[type="checkbox"]')!;
    privacy.click();
    fixture.detectChanges();
  }

  async function submit(): Promise<void> {
    el.querySelector<HTMLFormElement>('form')!.dispatchEvent(new Event('submit'));
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
  }

  beforeEach(async () => {
    localStorage.removeItem('dr-meriam-lang');
    email = jasmine.createSpyObj<EmailService>('EmailService', ['sendAppointmentRequest']);
    await TestBed.configureTestingModule({
      imports: [AppointmentComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([]), { provide: EmailService, useValue: email }],
    }).compileComponents();
    await initLanguage();
    fixture = TestBed.createComponent(AppointmentComponent);
    el = fixture.nativeElement;
    fixture.detectChanges();
  });

  it('shows required-field errors, wires aria-invalid and focuses the first invalid field', async () => {
    await submit();
    expect(el.querySelectorAll('.field-error-text').length).toBe(4);
    const name = el.querySelector<HTMLInputElement>('#fullName')!;
    expect(name.getAttribute('aria-invalid')).toBe('true');
    expect(name.getAttribute('aria-describedby')).toBe('fullName-error');
    expect(document.activeElement).toBe(name);
    expect(email.sendAppointmentRequest).not.toHaveBeenCalled();
  });

  it('flags an invalid phone number with a specific message', async () => {
    type('phone', '12345');
    el.querySelector<HTMLInputElement>('#phone')!.dispatchEvent(new Event('blur'));
    fixture.detectChanges();
    expect(el.querySelector('#phone-error')?.textContent).not.toContain('appointment.errors');
    expect(fixture.componentInstance.form.get('phone')?.hasError('phone')).toBeTrue();
  });

  it('sets the date picker minimum to the local date', () => {
    expect(el.querySelector<HTMLInputElement>('#preferredDate')!.min).toBe(localIsoDate());
  });

  it('confirms "sent" only when the email was actually delivered', async () => {
    email.sendAppointmentRequest.and.resolveTo({ sent: true });
    fillValidForm();
    await submit();
    const result = el.querySelector('[data-testid="appointment-result"]')!;
    expect(result.getAttribute('data-outcome')).toBe('sent');
    expect(result.textContent).toContain('Demande envoyée');
  });

  it('does not claim the request was sent when email is not configured (bug B1)', async () => {
    email.sendAppointmentRequest.and.resolveTo({ sent: false, reason: 'not-configured' });
    fillValidForm();
    await submit();
    const result = el.querySelector('[data-testid="appointment-result"]')!;
    expect(result.getAttribute('data-outcome')).toBe('not-configured');
    expect(result.textContent).not.toContain('Demande envoyée');
    expect(result.textContent).toContain('Dernière étape');
  });

  it('hands the filled request over to WhatsApp', async () => {
    email.sendAppointmentRequest.and.resolveTo({ sent: false, reason: 'not-configured' });
    const openChat = spyOn(TestBed.inject(WhatsappService), 'openChat');
    fillValidForm();
    await submit();
    el.querySelector<HTMLButtonElement>('[data-testid="appointment-result"] .btn-whatsapp')!.click();
    expect(openChat).toHaveBeenCalledWith(jasmine.objectContaining({ fullName: 'Amel Ben Salah', phone: '29 595 314' }));
  });

  it('shows an error state with retry when delivery fails', async () => {
    email.sendAppointmentRequest.and.resolveTo({ sent: false, reason: 'error' });
    fillValidForm();
    await submit();
    expect(el.querySelector('[data-outcome="error"]')).not.toBeNull();
    el.querySelector<HTMLButtonElement>('[data-outcome="error"] .btn-primary')!.click();
    fixture.detectChanges();
    expect(el.querySelector('form')).not.toBeNull();
    // the values are kept, so the user can retry without retyping
    expect(el.querySelector<HTMLInputElement>('#fullName')!.value).toBe('Amel Ben Salah');
  });

  it('resets the form for a new request', async () => {
    email.sendAppointmentRequest.and.resolveTo({ sent: true });
    fillValidForm();
    await submit();
    el.querySelector<HTMLButtonElement>('[data-testid="appointment-result"] .btn-ghost')!.click();
    fixture.detectChanges();
    expect(el.querySelector<HTMLInputElement>('#fullName')!.value).toBe('');
    expect(fixture.componentInstance.form.pristine).toBeTrue();
  });
});
