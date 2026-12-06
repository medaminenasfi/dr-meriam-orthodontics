import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Dr. Meriam Nasfi Bahri — Orthodontiste à Gabès' },
  { path: '**', redirectTo: '' },
];
