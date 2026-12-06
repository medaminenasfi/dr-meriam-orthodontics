import { Injectable, inject } from '@angular/core';
import { clinicConfig } from '../config/clinic.config';
import { AppointmentRequest } from '../models/appointment.model';
import { LanguageService } from './language.service';

@Injectable({ providedIn: 'root' })
export class WhatsappService {
  private readonly lang = inject(LanguageService);

  openChat(request?: AppointmentRequest): void {
    const base = clinicConfig.clinic.whatsappUrl;
    const message = request ? this.buildMessage(request) : this.greeting();
    const url = `${base}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener');
  }

  private greeting(): string {
    return this.lang.lang() === 'ar'
      ? 'مرحباً، أودّ طلب موعد للاستشارة في عيادة الدكتورة مريم ناصفي بحري.'
      : 'Bonjour, je souhaite prendre rendez-vous au cabinet du Dr. Meriam Nasfi Bahri.';
  }

  private buildMessage(r: AppointmentRequest): string {
    const ar = this.lang.lang() === 'ar';
    const category = ar
      ? r.patientCategory === 'child' ? 'طفل' : 'بالغ'
      : r.patientCategory === 'child' ? 'Enfant' : 'Adulte';
    const treatment = ar
      ? {
          'orthodontie-enfant': 'تقويم أسنان الأطفال',
          'orthodontie-adulte': 'تقويم أسنان الكبار',
          'orthodontie-invisible': 'التقويم الشفاف',
          'consultation-generale': 'استشارة عامة',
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
      : [
          'Bonjour, je souhaite prendre rendez-vous :',
          `Nom : ${r.fullName}`,
          `Téléphone : ${r.phone}`,
          `Patient : ${category}`,
          `Traitement : ${treatment}`,
          `Date souhaitée : ${r.preferredDate}`,
        ];
    if (r.message?.trim()) {
      lines.push(ar ? `رسالة: ${r.message.trim()}` : `Message : ${r.message.trim()}`);
    }
    return lines.join('\n');
  }
}
