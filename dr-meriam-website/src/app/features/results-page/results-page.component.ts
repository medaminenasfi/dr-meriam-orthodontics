import { Component } from '@angular/core';
import { ResultsComponent } from '../results/results.component';

@Component({
  selector: 'app-results-page',
  standalone: true,
  imports: [ResultsComponent],
  template: `
    <div class="pt-16 xl:pt-20">
      <app-results />
    </div>
  `,
})
export class ResultsPageComponent {}
