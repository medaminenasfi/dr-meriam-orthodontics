import { Component } from '@angular/core';
import { HeroComponent } from '../hero/hero.component';
import { DoctorComponent } from '../doctor/doctor.component';
import { TrustComponent } from '../trust/trust.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroComponent,
    DoctorComponent,
    TrustComponent,
  ],
  template: `
    <div>
      <app-hero />
      <app-doctor />
      <app-trust />
    </div>
  `,
})
export class HomeComponent {}
