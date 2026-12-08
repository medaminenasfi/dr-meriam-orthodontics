import { Component } from '@angular/core';
import { HeroComponent } from '../hero/hero.component';
import { DoctorComponent } from '../doctor/doctor.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroComponent,
    DoctorComponent,
  ],
  template: `
    <main>
      <app-hero />
      <app-doctor />
    </main>
  `,
})
export class HomeComponent {}
