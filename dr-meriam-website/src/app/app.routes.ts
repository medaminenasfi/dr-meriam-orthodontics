import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { ResultsPageComponent } from './features/results-page/results-page.component';
import { AlignersPageComponent } from './features/aligners-page/aligners-page.component';
import { ContactPageComponent } from './features/contact-page/contact-page.component';
import { AppointmentPageComponent } from './features/appointment-page/appointment-page.component';
import { GalleryPageComponent } from './features/gallery-page/gallery-page.component';
import { TreatmentsPageComponent } from './features/treatments-page/treatments-page.component';
import { FaqPageComponent } from './features/faq-page/faq-page.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Dr. Meriam Nasfi Bahri — Orthodontiste à Gabès' },
  { path: 'resultats', component: ResultsPageComponent, title: 'Nos sourires — Dr. Meriam Nasfi Bahri' },
  { path: 'aligneurs', component: AlignersPageComponent, title: 'Aligneurs transparents — Dr. Meriam Nasfi Bahri' },
  { path: 'contact', component: ContactPageComponent, title: 'Contact — Dr. Meriam Nasfi Bahri' },
  { path: 'rendez-vous', component: AppointmentPageComponent, title: 'Prendre rendez-vous — Dr. Meriam Nasfi Bahri' },
  { path: 'cabinet', component: GalleryPageComponent, title: 'Le cabinet — Dr. Meriam Nasfi Bahri' },
  { path: 'traitements', component: TreatmentsPageComponent, title: 'Traitements — Dr. Meriam Nasfi Bahri' },
  { path: 'faq', component: FaqPageComponent, title: 'FAQ — Dr. Meriam Nasfi Bahri' },
  { path: '**', redirectTo: '' },
];
