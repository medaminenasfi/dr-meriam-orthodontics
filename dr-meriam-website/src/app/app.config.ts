import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideLucideIcons } from '@lucide/angular';
import {
  LucideMessagesSquare, LucideClipboardCheck, LucideFileText,
  LucideCalendarCheck, LucideEye, LucideSmile, LucideRuler, LucideSparkles,
  LucideRepeat, LucideBaby, LucideUser, LucideBone,
  LucideChevronDown, LucideCheck, LucideUtensilsCrossed, LucideShieldCheck,
} from '@lucide/angular';

import { routes } from './app.routes';
import { LanguageService } from './core/services/language.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes, withInMemoryScrolling({
      scrollPositionRestoration: 'enabled',
      anchorScrolling: 'enabled',
    })),
    provideHttpClient(),
    provideLucideIcons(
      LucideMessagesSquare, LucideClipboardCheck, LucideFileText,
      LucideCalendarCheck, LucideEye, LucideSmile, LucideRuler, LucideSparkles,
      LucideRepeat, LucideBaby, LucideUser, LucideBone,
      LucideChevronDown, LucideCheck, LucideUtensilsCrossed, LucideShieldCheck
    ),
    LanguageService,
  ],
};
