import { Component } from '@angular/core';
import { ContactComponent } from '../contact/contact.component';

@Component({
  selector: 'app-contact-page',
  standalone: true,
  imports: [ContactComponent],
  template: `
    <div class="pt-16 xl:pt-20">
      <app-contact />
    </div>
  `,
})
export class ContactPageComponent {}
