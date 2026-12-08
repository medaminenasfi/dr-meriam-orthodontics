import { Component } from '@angular/core';
import { TreatmentsComponent } from '../treatments/treatments.component';
import { AgesComponent } from '../ages/ages.component';

@Component({
  selector: 'app-treatments-page',
  standalone: true,
  imports: [TreatmentsComponent, AgesComponent],
  template: `
    <div class="pt-16 xl:pt-20">
      <app-treatments />
      <app-ages />
    </div>
  `,
})
export class TreatmentsPageComponent {}
