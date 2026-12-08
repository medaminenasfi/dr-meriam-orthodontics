import { Component } from '@angular/core';
import { HeroComponent } from '../hero/hero.component';
import { DoctorComponent } from '../doctor/doctor.component';
import { FaqComponent } from '../faq/faq.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroComponent,
    DoctorComponent,
    FaqComponent,
  ],
  template: `
    <main>
      <app-hero />
      <app-doctor />
      <app-faq />
    </main>
  `,
})
export class HomeComponent {}
