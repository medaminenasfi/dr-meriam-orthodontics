import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { WhatsappService } from './whatsapp.service';
import { DemoService } from './demo.service';
import { AppointmentRequest } from '../models/appointment.model';
import { initLanguage, switchLanguage } from '../../../testing/i18n-testing';

const request: AppointmentRequest = {
  fullName: 'Amel Ben Salah',
  phone: '+216 29 000 000',
  patientCategory: 'child',
  treatmentType: 'orthodontie-invisible',
  preferredDate: '2030-03-14',
  message: '  Disponible le matin  ',
  privacyAccepted: true,
};

describe('WhatsappService', () => {
  let service: WhatsappService;

  beforeEach(() => {
    localStorage.removeItem('dr-meriam-lang');
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(WhatsappService);
  });

  afterEach(() => localStorage.removeItem('dr-meriam-lang'));

  it('builds a French message with every request field', async () => {
    await initLanguage();
    const message = service.buildMessage(request);
    expect(message).toContain('Nom : Amel Ben Salah');
    expect(message).toContain('Patient : Enfant');
    expect(message).toContain('Traitement : Orthodontie invisible');
    expect(message).toContain('Date souhaitée : 2030-03-14');
    expect(message).toContain('Message : Disponible le matin');
  });

  it('localizes the message in Arabic and English', async () => {
    const lang = await initLanguage();
    await switchLanguage(lang, 'ar');
    expect(service.buildMessage(request)).toContain('التقويم الشفاف');
    await switchLanguage(lang, 'en');
    expect(service.buildMessage(request)).toContain('Treatment: Invisible orthodontics');
  });

  it('omits an empty message line', async () => {
    await initLanguage();
    expect(service.buildMessage({ ...request, message: '   ' })).not.toContain('Message');
  });

  it('encodes the message in the wa.me URL', () => {
    expect(service.chatUrl('Bonjour & merci')).toBe('https://wa.me/21629595314?text=Bonjour%20%26%20merci');
  });

  it('opens WhatsApp in a new tab outside demo mode', async () => {
    await initLanguage();
    const open = spyOn(window, 'open');
    service.openChat();
    expect(open).toHaveBeenCalledWith(jasmine.stringMatching(/^https:\/\/wa\.me\/21629595314\?text=Bonjour/), '_blank', 'noopener');
  });

  it('shows a simulated notice instead of opening WhatsApp in demo mode', async () => {
    await initLanguage();
    const demo = TestBed.inject(DemoService);
    (demo as { enabled: boolean }).enabled = true;
    const open = spyOn(window, 'open');
    service.openChat(request);
    expect(open).not.toHaveBeenCalled();
    expect(demo.notice()?.kind).toBe('whatsapp');
    expect(demo.notice()?.detail).toContain('Amel Ben Salah');
  });
});
