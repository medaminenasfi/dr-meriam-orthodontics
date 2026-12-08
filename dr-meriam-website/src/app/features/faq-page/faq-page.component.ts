import { Component } from '@angular/core';
import { FaqComponent } from '../faq/faq.component';

@Component({
  selector: 'app-faq-page',
  standalone: true,
  imports: [FaqComponent],
  template: `
    <div class="pt-16 xl:pt-20">
      <app-faq />
    </div>
  `,
})
export class FaqPageComponent {}
