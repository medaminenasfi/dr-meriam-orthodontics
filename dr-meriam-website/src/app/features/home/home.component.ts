import { Component } from '@angular/core';
import { NavbarComponent } from '../../layout/navbar/navbar.component';
import { FooterComponent } from '../../layout/footer/footer.component';
import { FloatingActionsComponent } from '../../layout/floating-actions/floating-actions.component';
import { HeroComponent } from '../hero/hero.component';
import { DoctorComponent } from '../doctor/doctor.component';
import { TreatmentsComponent } from '../treatments/treatments.component';
import { AlignersComponent } from '../aligners/aligners.component';
import { PatientJourneyComponent } from '../patient-journey/patient-journey.component';
import { GalleryComponent } from '../gallery/gallery.component';
import { ResultsComponent } from '../results/results.component';
import { FaqComponent } from '../faq/faq.component';
import { AppointmentComponent } from '../appointment/appointment.component';
import { ContactComponent } from '../contact/contact.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    NavbarComponent,
    HeroComponent,
    DoctorComponent,
    TreatmentsComponent,
    AlignersComponent,
    PatientJourneyComponent,
    GalleryComponent,
    ResultsComponent,
    FaqComponent,
    AppointmentComponent,
    ContactComponent,
    FooterComponent,
    FloatingActionsComponent,
  ],
  template: `
    <app-navbar />
    <main>
      <app-hero />
      <app-doctor />
      <app-treatments />
      <app-results />
      <app-aligners />
      <app-patient-journey />
      <app-gallery />
      <app-appointment />
      <app-contact />
      <app-faq />
    </main>
    <app-footer />
    <app-floating-actions />
  `,
})
export class HomeComponent {}
