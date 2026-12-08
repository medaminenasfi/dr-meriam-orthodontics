import { Component } from '@angular/core';
import { GalleryComponent } from '../gallery/gallery.component';

@Component({
  selector: 'app-gallery-page',
  standalone: true,
  imports: [GalleryComponent],
  template: `
    <div class="pt-16 xl:pt-20">
      <app-gallery />
    </div>
  `,
})
export class GalleryPageComponent {}
