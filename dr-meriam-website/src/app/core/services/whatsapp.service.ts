import { Injectable, inject } from '@angular/core';
import { clinicConfig } from '../config/clinic.config';
import { AppointmentRequest } from '../models/appointment.model';
import { LanguageService } from './language.service';
import { DemoService } from './demo.service';

@Injectable({ providedIn: 'root' })
export class WhatsappService {
  private readonly lang = inject(LanguageService);
  private readonly demo = inject(DemoService);

  /** Opens WhatsApp with a greeting, or with the details of an appointment request. */
  openChat(request?: AppointmentRequest): void {
    const message = request ? this.buildMessage(request) : this.greeting();
    if (this.demo.enabled) {
      this.demo.show({ kind: 'whatsapp', detail: message });
      return;
    }
    window.open(this.chatUrl(message), '_blank', 'noopener');
  }

  chatUrl(message: string): string {
    return `${clinicConfig.clinic.whatsappUrl}?text=${encodeURIComponent(message)}`;
  }

  greeting(): string {
    const l = this.lang.lang();
    if (l === 'ar') {
      return 'مرحباً، أودّ طلب موعد للاستشارة في عيادة الدكتورة مريم ناصفي بحري.';
    }
    if (l === 'en') {
      return 'Hello, I would like to book an appointment at the practice of Dr. Meriam Nasfi Bahri.';
    }
    return 'Bonjour, je souhaite prendre rendez-vous au cabinet du Dr. Meriam Nasfi Bahri.';
  }

  buildMessage(r: AppointmentRequest): string {
    const l = this.lang.lang();
    const ar = l === 'ar';
    const en = l === 'en';
    const category = ar
      ? r.patientCategory === 'child' ? 'طفل' : 'بالغ'
      : en
        ? r.patientCategory === 'child' ? 'Child' : 'Adult'
        : r.patientCategory === 'child' ? 'Enfant' : 'Adulte';
    const treatment = ar
      ? {
          'orthodontie-enfant': 'تقويم أسنان الأطفال',
          'orthodontie-adulte': 'تقويم أسنان الكبار',
          'orthodontie-invisible': 'التقويم الشفاف',
          'consultation-generale': 'استشارة عامة',
        }[r.treatmentType]
      : en
        ? {
            'orthodontie-enfant': "Children's orthodontics",
            'orthodontie-adulte': 'Adult orthodontics',
            'orthodontie-invisible': 'Invisible orthodontics',
            'consultation-generale': 'General consultation',
          }[r.treatmentType]
        : {
            'orthodontie-enfant': "Orthodontie de l'enfant",
            'orthodontie-adulte': "Orthodontie de l'adulte",
            'orthodontie-invisible': 'Orthodontie invisible',
            'consultation-generale': 'Consultation générale',
          }[r.treatmentType];

    const lines = ar
      ? [
          'مرحباً، أودّ طلب موعد:',
          `الاسم: ${r.fullName}`,
          `الهاتف: ${r.phone}`,
          `الفئة: ${category}`,
          `العلاج المطلوب: ${treatment}`,
          `التاريخ المفضل: ${r.preferredDate}`,
        ]
      : en
        ? [
            'Hello, I would like to book an appointment:',
            `Name: ${r.fullName}`,
            `Phone: ${r.phone}`,
            `Patient: ${category}`,
            `Treatment: ${treatment}`,
            `Preferred date: ${r.preferredDate}`,
          ]
        : [
            'Bonjour, je souhaite prendre rendez-vous :',
            `Nom : ${r.fullName}`,
            `Téléphone : ${r.phone}`,
            `Patient : ${category}`,
            `Traitement : ${treatment}`,
            `Date souhaitée : ${r.preferredDate}`,
          ];
    if (r.message?.trim()) {
      lines.push(ar ? `رسالة: ${r.message.trim()}` : en ? `Message: ${r.message.trim()}` : `Message : ${r.message.trim()}`);
    }
    return lines.join('\n');
  }
}
