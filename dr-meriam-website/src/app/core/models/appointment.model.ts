export type PatientCategory = 'child' | 'adult';

export type TreatmentType =
  | 'orthodontie-enfant'
  | 'orthodontie-adulte'
  | 'orthodontie-invisible'
  | 'consultation-generale';

export interface AppointmentRequest {
  fullName: string;
  phone: string;
  patientCategory: PatientCategory;
  treatmentType: TreatmentType;
  preferredDate: string;
  message?: string;
  privacyAccepted: boolean;
}

export type FormStatus = 'idle' | 'submitting' | 'success' | 'error';
