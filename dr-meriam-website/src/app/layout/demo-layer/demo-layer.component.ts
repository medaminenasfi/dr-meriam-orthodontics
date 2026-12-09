import { Component, ElementRef, HostListener, effect, inject, viewChild } from '@angular/core';
import { LucideFlaskConical, LucideMessageCircle, LucidePhone } from '@lucide/angular';
import { LanguageService } from '../../core/services/language.service';
import { DemoService } from '../../core/services/demo.service';
import { WhatsappService } from '../../core/services/whatsapp.service';

/**
 * Only rendered in the portfolio demo build. Shows a permanent "demo" badge and
 * intercepts every action that would contact the real clinic (tel: and WhatsApp
 * links, WhatsApp buttons), explaining what the real site would do instead.
 */
@Component({
  selector: 'app-demo-layer',
  standalone: true,
  imports: [LucideFlaskConical, LucideMessageCircle, LucidePhone],
  template: `
    <button
      type="button"
      (click)="infoDialog().nativeElement.showModal()"
      class="fixed bottom-4 start-4 z-40 inline-flex items-center gap-1.5 rounded-full bg-amber-300 px-3.5 py-2 text-xs font-bold text-amber-950 shadow-lg ring-1 ring-amber-500/40 transition hover:bg-amber-200"
      data-testid="demo-badge"
    >
      <svg lucideFlaskConical [size]="14" aria-hidden="true"></svg>
      {{ lang.t('demo.badge') }}
    </button>

    <dialog #info class="demo-dialog" [attr.aria-label]="lang.t('demo.title')">
      <h2 class="font-display text-xl font-semibold text-ink">{{ lang.t('demo.title') }}</h2>
      <p class="mt-3 text-sm leading-relaxed text-ink/70">{{ lang.t('demo.text') }}</p>
      <form method="dialog" class="mt-6 text-end">
        <button class="btn-primary !py-2.5">{{ lang.t('demo.close') }}</button>
      </form>
    </dialog>

    <dialog #notice class="demo-dialog" (close)="demo.dismiss()" data-testid="demo-notice"
      [attr.aria-label]="demo.notice()?.kind === 'phone' ? lang.t('demo.phoneTitle') : lang.t('demo.whatsappTitle')">
      @if (demo.notice(); as n) {
        <div class="flex items-center gap-3">
          <span [class]="'flex h-10 w-10 items-center justify-center rounded-xl text-white ' + (n.kind === 'phone' ? 'bg-brand-800' : 'bg-[#0e7c3e]')">
            @if (n.kind === 'phone') {
              <svg lucidePhone [size]="18" aria-hidden="true"></svg>
            } @else {
              <svg lucideMessageCircle [size]="18" aria-hidden="true"></svg>
            }
          </span>
          <h2 class="font-display text-xl font-semibold text-ink">
            {{ n.kind === 'phone' ? lang.t('demo.phoneTitle') : lang.t('demo.whatsappTitle') }}
          </h2>
        </div>
        <p class="mt-4 text-sm text-ink/70">{{ n.kind === 'phone' ? lang.t('demo.phoneText') : lang.t('demo.whatsappText') }}</p>
        <pre class="mt-3 max-h-64 overflow-auto whitespace-pre-wrap rounded-2xl bg-[#e7f6ec] p-4 font-sans text-sm leading-relaxed text-ink" [attr.dir]="n.kind === 'phone' ? 'ltr' : null">{{ n.detail }}</pre>
        <p class="mt-3 text-xs text-ink/65">{{ lang.t('demo.text') }}</p>
      }
      <form method="dialog" class="mt-6 text-end">
        <button class="btn-primary !py-2.5">{{ lang.t('demo.close') }}</button>
      </form>
    </dialog>
  `,
  styles: [`
    .demo-dialog {
      width: min(92vw, 30rem);
      border-radius: 1.5rem;
      padding: 1.75rem;
      box-shadow: 0 25px 50px -12px rgb(14 32 29 / 0.35);
    }
    .demo-dialog::backdrop { background: rgb(14 32 29 / 0.6); backdrop-filter: blur(2px); }
  `],
})
export class DemoLayerComponent {
  readonly lang = inject(LanguageService);
  readonly demo = inject(DemoService);
  private readonly whatsapp = inject(WhatsappService);
  readonly infoDialog = viewChild.required<ElementRef<HTMLDialogElement>>('info');
  private readonly noticeDialog = viewChild.required<ElementRef<HTMLDialogElement>>('notice');

  constructor() {
    effect(() => {
      const dialog = this.noticeDialog().nativeElement;
      if (this.demo.notice() && !dialog.open) dialog.showModal();
    });
  }

  /** Capture-phase interception of links that would call or message the real clinic. */
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const link = (event.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
    if (!link) return;
    const href = link.getAttribute('href') ?? '';
    if (href.startsWith('tel:')) {
      event.preventDefault();
      this.demo.show({ kind: 'phone', detail: link.textContent?.trim() || href.slice(4) });
    } else if (href.startsWith('https://wa.me/')) {
      event.preventDefault();
      const text = new URL(href).searchParams.get('text');
      this.demo.show({ kind: 'whatsapp', detail: text ?? this.whatsapp.greeting() });
    }
  }
}
