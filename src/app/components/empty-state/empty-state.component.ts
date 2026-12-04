import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IconComponent } from '../icon/icon.component';
import { UploadZoneComponent } from '../upload-zone/upload-zone.component';

export const SAMPLE_PDF = {
  url: 'sample/Northwind-Coffee-Help-Center.pdf',
  name: 'Northwind-Coffee-Help-Center.pdf',
  suggestions: [
    "Can I get a refund on an opened bag, and how long does it take?",
    'Summarize the main points',
    'What are the wholesale terms?'
  ]
};

/** First run: no document open yet. */
@Component({
  selector: 'app-empty-state',
  standalone: true,
  imports: [IconComponent, UploadZoneComponent],
  templateUrl: './empty-state.component.html',
  styles: [`
    :host { display: flex; flex-direction: column; height: 100%; min-height: 0; }
    .body { flex: 1; min-height: 0; display: flex; padding: 40px; }
    .inner { width: 100%; max-width: 600px; margin: auto; display: flex; flex-direction: column; gap: 28px; }
    h1 { font-size: 34px; line-height: 1.15; font-weight: 600; letter-spacing: -0.03em; margin-bottom: 10px; text-wrap: balance; }
    .lede { font-size: 16px; line-height: 1.6; color: var(--muted); max-width: 520px; text-wrap: pretty; }
    .divider { display: flex; align-items: center; gap: 14px; font-size: 12px; color: var(--faint); }
    .divider::before, .divider::after { content: ''; flex: 1; height: 1px; background: var(--line); }
    .sample { border-radius: 14px; border: 1px solid var(--line); background: var(--card); padding: 16px; }
    .sample .eyebrow { display: none; margin-bottom: 12px; }
    .sample-row { display: flex; align-items: center; gap: 12px; }
    .sample-icon { width: 36px; height: 36px; flex: none; border-radius: 9px; background: var(--raise); display: grid; place-items: center; color: var(--accent); }
    .sample-text { flex: 1; min-width: 0; }
    .sample-name { font-size: 14px; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .sample-meta { font-size: 12.5px; color: var(--muted-2); margin-top: 2px; }
    .open { height: 32px; padding: 0 14px; font-size: 13px; }
    .chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; padding-top: 14px; border-top: 1px solid var(--line); }
    .chip {
      min-height: 30px; padding: 5px 12px; border-radius: 15px; text-align: left;
      border: 1px solid var(--line-2); font-size: 13px; color: var(--text-2);
      transition: border-color .15s, color .15s;
    }
    .chip:hover:not(:disabled) { border-color: var(--accent); color: var(--text); }
    .chip:disabled { opacity: .5; }
    .composer { flex: none; padding: 8px 32px 20px; }
    .composer-box {
      max-width: 700px; margin: 0 auto; padding: 14px 14px 10px 16px;
      border-radius: 14px; border: 1px solid var(--line); background: var(--rail);
      color: var(--disabled); font-size: 15px;
    }
    .composer-send { display: flex; justify-content: flex-end; margin-top: 10px; }
    .composer-send span { width: 32px; height: 32px; border-radius: 9px; background: var(--raise); display: grid; place-items: center; }
    @media (max-width: 767px) {
      .body { padding: 20px; }
      .inner { margin: 0; gap: 20px; }
      h1 { font-size: 27px; margin-bottom: 8px; }
      .lede { font-size: 15px; }
      .lede .desktop { display: none; }
      .divider { display: none; }
      .sample { padding: 14px; }
      .sample .eyebrow { display: block; }
      .sample-meta .topics { display: none; }
      .open { background: none; color: var(--accent); padding: 0; font-weight: 500; font-size: 14px; }
      .open:hover:not(:disabled) { background: none; }
      .chips { flex-direction: column; }
      .chip { min-height: 44px; border-radius: 10px; padding: 0 14px; font-size: 14px; }
      .composer { display: none; }
    }
  `]
})
export class EmptyStateComponent {
  @Input() isUploading = false;
  @Input() backendWaking = false;
  @Input() errorMessage: string | null = null;
  @Output() fileDropped = new EventEmitter<File>();
  @Output() browse = new EventEmitter<void>();
  @Output() openSample = new EventEmitter<string | null>();

  readonly sample = SAMPLE_PDF;

  get busy(): boolean {
    return this.isUploading || this.backendWaking;
  }
}
