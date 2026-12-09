import { Component, inject, signal, OnInit, OnDestroy } from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, Subscription } from 'rxjs';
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

      <!-- Mobile appointment shortcut (not on the appointment page itself) -->
      @if (!onAppointmentPage()) {
      <a
        routerLink="/rendez-vous"
        class="sm:hidden flex items-center gap-1.5 whitespace-nowrap rounded-full bg-brand-800 px-4 py-2.5 text-[13px] font-semibold text-white shadow-lg shadow-brand-950/20"
      >
        <svg lucideCalendar [size]="16" aria-hidden="true"></svg>
        {{ lang.t('floating.appointment') }}
      </a>
      }

      <a
        routerLink="/resultats"
        class="group hidden items-center gap-1.5 whitespace-nowrap rounded-full bg-brand-300 sm:flex px-4 py-2.5 text-[13px] font-semibold text-brand-950 shadow-lg shadow-brand-950/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-200 sm:gap-2 sm:px-5 sm:text-sm"
        [attr.aria-label]="lang.t('floating.results')"
      >
        <svg lucideSmile [size]="18" aria-hidden="true" class="h-4 w-4 shrink-0 sm:h-5 sm:w-5"></svg>
        {{ lang.t('floating.results') }}
      </a>

      <button
        type="button"
        (click)="whatsapp.openChat()"
        class="group flex h-12 w-12 items-center justify-center gap-2 overflow-hidden rounded-full bg-[#0e7c3e] text-white shadow-lg shadow-green-900/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0b6a35] sm:w-auto sm:px-5"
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
  readonly onAppointmentPage = signal(false);
  private footerObserver?: IntersectionObserver;
  private readonly router = inject(Router);
  private routerSub?: Subscription;

  private onScroll = () => this.showTop.set(window.scrollY > 600);

  ngOnInit(): void {
    window.addEventListener('scroll', this.onScroll, { passive: true });
    this.onScroll();
    this.onAppointmentPage.set(this.router.url.startsWith('/rendez-vous'));
    this.routerSub = this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => this.onAppointmentPage.set(e.urlAfterRedirects.startsWith('/rendez-vous')));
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
    this.routerSub?.unsubscribe();
  }

  scrollTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
