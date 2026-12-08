import { Component } from '@angular/core';
import { AppointmentComponent } from '../appointment/appointment.component';

@Component({
  selector: 'app-appointment-page',
  standalone: true,
  imports: [AppointmentComponent],
  template: `
    <div class="pt-16 xl:pt-20">
      <app-appointment />
    </div>
  `,
})
export class AppointmentPageComponent {}
