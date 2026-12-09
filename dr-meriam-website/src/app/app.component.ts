import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './layout/navbar/navbar.component';
import { FooterComponent } from './layout/footer/footer.component';
import { FloatingActionsComponent } from './layout/floating-actions/floating-actions.component';
import { DemoLayerComponent } from './layout/demo-layer/demo-layer.component';
import { LanguageService } from './core/services/language.service';
import { DemoService } from './core/services/demo.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent, FooterComponent, FloatingActionsComponent, DemoLayerComponent],
  template: `
    <a
      href="#main"
      (click)="skipToMain($event)"
      class="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-brand-800 focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
    >{{ lang.t('skip') }}</a>
    <app-navbar />
    <main id="main" tabindex="-1" class="outline-none">
      <router-outlet />
    </main>
    <app-footer />
    <app-floating-actions />
    @if (demo.enabled) {
      <app-demo-layer />
    }
  `,
})
export class AppComponent {
  readonly lang = inject(LanguageService);
  readonly demo = inject(DemoService);

  /** Moves focus (not only scroll) to the main landmark, so keyboard users skip the menu. */
  skipToMain(event: Event): void {
    event.preventDefault();
    const main = document.getElementById('main');
    main?.focus();
    main?.scrollIntoView();
  }
}
