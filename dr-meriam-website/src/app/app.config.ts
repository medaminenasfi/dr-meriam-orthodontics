import { ApplicationConfig, inject, provideAppInitializer, provideZoneChangeDetection } from '@angular/core';
import { TitleStrategy, provideRouter, withInMemoryScrolling } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideLucideIcons } from '@lucide/angular';
import {
  LucideMessagesSquare, LucideClipboardCheck, LucideFileText,
  LucideCalendarCheck, LucideEye, LucideSmile, LucideRuler, LucideSparkles,
  LucideRepeat, LucideBaby, LucideUser, LucideBone,
  LucideChevronDown, LucideCheck, LucideUtensilsCrossed, LucideShieldCheck,
  LucideArmchair, LucideCreditCard, LucideTv, LucideAward,
} from '@lucide/angular';

import { routes } from './app.routes';
import { LanguageService } from './core/services/language.service';
import { I18nTitleStrategy } from './core/seo/i18n-title.strategy';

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
      LucideChevronDown, LucideCheck, LucideUtensilsCrossed, LucideShieldCheck,
      LucideArmchair, LucideCreditCard, LucideTv, LucideAward
    ),
    // Translations are loaded before the first render: no flash of raw i18n keys.
    provideAppInitializer(() => inject(LanguageService).init()),
    { provide: TitleStrategy, useClass: I18nTitleStrategy },
  ],
};
