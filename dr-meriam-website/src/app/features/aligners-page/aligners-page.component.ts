import { Component } from '@angular/core';
import { AlignersComponent } from '../aligners/aligners.component';
import { AdviceComponent } from '../advice/advice.component';

@Component({
  selector: 'app-aligners-page',
  standalone: true,
  imports: [AlignersComponent, AdviceComponent],
  template: `
    <div class="pt-16 xl:pt-20">
      <app-aligners />
      <app-advice />
    </div>
  `,
})
export class AlignersPageComponent {}
