import { Injectable, signal } from '@angular/core';
import { environment } from '../../../environments/environment';

export interface DemoNotice {
  kind: 'whatsapp' | 'phone';
  /** Pre-filled WhatsApp message or phone number that the real site would use. */
  detail: string;
}

/**
 * Portfolio demo mode. In the demo build nothing leaves the browser: actions that
 * would contact the real clinic open an explanatory notice instead.
 */
@Injectable({ providedIn: 'root' })
export class DemoService {
  readonly enabled = environment.demo;
  readonly notice = signal<DemoNotice | null>(null);

  show(notice: DemoNotice): void {
    this.notice.set(notice);
  }

  dismiss(): void {
    this.notice.set(null);
  }
}
