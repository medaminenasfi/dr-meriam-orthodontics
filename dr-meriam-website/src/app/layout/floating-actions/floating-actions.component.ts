import { Component, inject, signal, OnInit, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideMessageCircle, LucideCalendar, LucideArrowUp, LucideSmile } from '@lucide/angular';
import { LanguageService } from '../../core/services/language.service';
import { WhatsappService } from '../../core/services/whatsapp.service';

@Component({
  selector: 'app-floating-actions',
  standalone: true,
  imports: [RouterLink, LucideMessageCircle, LucideCalendar, LucideArrowUp, LucideSmile],
  template: `
    <div
      [class]="'fixed bottom-4 end-4 z-40 flex animate-fade-up flex-col items-end gap-2.5 transition-all duration-300 ' + (footerVisible() ? 'pointer-events-none translate-y-4 opacity-0' : '')"
    >
      @if (showTop()) {
        <button
          type="button"
          (click)="scrollTop()"
          class="flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-800 shadow-lg ring-1 ring-stone-200 transition hover:-translate-y-0.5"
          [attr.aria-label]="lang.t('floating.top')"
        >
          <svg lucideArrowUp [size]="16" aria-hidden="true"></svg>
        </button>
      }

      <!-- Mobile appointment shortcut -->
      <a
        routerLink="/rendez-vous"
        class="sm:hidden flex items-center gap-1.5 whitespace-nowrap rounded-full bg-brand-800 px-4 py-2.5 text-[13px] font-semibold text-white shadow-lg shadow-brand-950/20"
      >
        <svg lucideCalendar [size]="16" aria-hidden="true"></svg>
        {{ lang.t('floating.appointment') }}
      </a>

      <a
        routerLink="/resultats"
        class="group flex h-12 w-12 items-center justify-center gap-2 overflow-hidden rounded-full bg-brand-300 text-brand-950 shadow-lg shadow-brand-950/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-200 sm:w-auto sm:px-5"
        [attr.aria-label]="lang.t('floating.results')"
      >
        <svg lucideSmile [size]="20" aria-hidden="true" class="shrink-0"></svg>
        <span class="hidden whitespace-nowrap text-sm font-semibold sm:inline">{{ lang.t('floating.results') }}</span>
      </a>

      <button
        type="button"
        (click)="whatsapp.openChat()"
        class="group flex h-12 w-12 items-center justify-center gap-2 overflow-hidden rounded-full bg-[#1faa55] text-white shadow-lg shadow-green-900/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#178f46] sm:w-auto sm:px-5"
        [attr.aria-label]="lang.t('floating.whatsapp')"
      >
        <svg lucideMessageCircle [size]="20" aria-hidden="true" class="shrink-0"></svg>
        <span class="hidden whitespace-nowrap text-sm font-semibold sm:inline">{{ lang.t('floating.whatsapp') }}</span>
      </button>
    </div>
  `,
})
export class FloatingActionsComponent implements OnInit, OnDestroy {
  readonly lang = inject(LanguageService);
  readonly whatsapp = inject(WhatsappService);
  readonly showTop = signal(false);
  readonly footerVisible = signal(false);
  private footerObserver?: IntersectionObserver;

  private onScroll = () => this.showTop.set(window.scrollY > 600);

  ngOnInit(): void {
    window.addEventListener('scroll', this.onScroll, { passive: true });
    this.onScroll();
    setTimeout(() => {
      const footer = document.querySelector('footer');
      if (footer) {
        this.footerObserver = new IntersectionObserver(
          ([entry]) => this.footerVisible.set(entry.isIntersecting),
          { threshold: 0.1 }
        );
        this.footerObserver.observe(footer);
      }
    });
  }

  ngOnDestroy(): void {
    window.removeEventListener('scroll', this.onScroll);
    this.footerObserver?.disconnect();
  }

  scrollTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
