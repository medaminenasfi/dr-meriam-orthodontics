import { Component, inject, signal, OnInit, OnDestroy } from '@angular/core';
import { LucideMessageCircle, LucideCalendar, LucideArrowUp } from '@lucide/angular';
import { LanguageService } from '../../core/services/language.service';
import { WhatsappService } from '../../core/services/whatsapp.service';

@Component({
  selector: 'app-floating-actions',
  standalone: true,
  imports: [LucideMessageCircle, LucideCalendar, LucideArrowUp],
  template: `
    <div class="fixed bottom-5 end-5 z-40 flex animate-fade-up flex-col items-end gap-3">
      @if (showTop()) {
        <button
          type="button"
          (click)="scrollTop()"
          class="flex h-11 w-11 items-center justify-center rounded-full bg-white text-brand-800 shadow-lg ring-1 ring-stone-200 transition hover:-translate-y-0.5"
          [attr.aria-label]="lang.t('floating.top')"
        >
          <svg lucideArrowUp [size]="18" aria-hidden="true"></svg>
        </button>
      }

      <!-- Mobile appointment shortcut -->
      <a
        href="#rendez-vous"
        class="sm:hidden flex items-center gap-2 rounded-full bg-brand-800 px-5 py-3 text-sm font-semibold text-white shadow-xl shadow-brand-950/20"
      >
        <svg lucideCalendar [size]="18" aria-hidden="true"></svg>
        {{ lang.t('floating.appointment') }}
      </a>

      <button
        type="button"
        (click)="whatsapp.openChat()"
        class="group flex items-center gap-2 rounded-full bg-[#1faa55] py-3 ps-4 pe-5 text-sm font-semibold text-white shadow-xl shadow-green-900/20 transition hover:-translate-y-0.5 hover:bg-[#178f46]"
        [attr.aria-label]="lang.t('floating.whatsapp')"
      >
        <svg lucideMessageCircle [size]="20" aria-hidden="true"></svg>
        <span class="hidden sm:inline">{{ lang.t('floating.whatsapp') }}</span>
      </button>
    </div>
  `,
})
export class FloatingActionsComponent implements OnInit, OnDestroy {
  readonly lang = inject(LanguageService);
  readonly whatsapp = inject(WhatsappService);
  readonly showTop = signal(false);

  private onScroll = () => this.showTop.set(window.scrollY > 600);

  ngOnInit(): void {
    window.addEventListener('scroll', this.onScroll, { passive: true });
    this.onScroll();
  }

  ngOnDestroy(): void {
    window.removeEventListener('scroll', this.onScroll);
  }

  scrollTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
