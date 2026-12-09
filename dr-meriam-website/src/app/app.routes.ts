import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';

/** `title` values are i18n keys, translated by I18nTitleStrategy. */
export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'titles.home' },
  {
    path: 'resultats',
    loadComponent: () => import('./features/results-page/results-page.component').then((m) => m.ResultsPageComponent),
    title: 'titles.results',
  },
  {
    path: 'aligneurs',
    loadComponent: () => import('./features/aligners-page/aligners-page.component').then((m) => m.AlignersPageComponent),
    title: 'titles.aligners',
  },
  {
    path: 'contact',
    loadComponent: () => import('./features/contact-page/contact-page.component').then((m) => m.ContactPageComponent),
    title: 'titles.contact',
  },
  {
    path: 'rendez-vous',
    loadComponent: () => import('./features/appointment-page/appointment-page.component').then((m) => m.AppointmentPageComponent),
    title: 'titles.appointment',
  },
  {
    path: 'cabinet',
    loadComponent: () => import('./features/gallery-page/gallery-page.component').then((m) => m.GalleryPageComponent),
    title: 'titles.clinic',
  },
  {
    path: 'traitements',
    loadComponent: () => import('./features/treatments-page/treatments-page.component').then((m) => m.TreatmentsPageComponent),
    title: 'titles.treatments',
  },
  {
    path: 'faq',
    loadComponent: () => import('./features/faq-page/faq-page.component').then((m) => m.FaqPageComponent),
    title: 'titles.faq',
  },
  {
    path: '**',
    loadComponent: () => import('./features/not-found/not-found.component').then((m) => m.NotFoundComponent),
    title: 'titles.notFound',
  },
];
