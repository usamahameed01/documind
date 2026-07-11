import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  template: `
    <div class="empty-state">
      <div class="empty-icon">💬</div>
      <div class="empty-title">Ask your PDF anything</div>
      <div class="empty-sub">Upload a document and start asking questions</div>
      <div class="suggested-qs">
        @for (q of suggestions; track q) {
          <div class="suggested-q" (click)="questionSelected.emit(q)">{{ q }}</div>
        }
      </div>
    </div>
  `,
  styles: [`
    .empty-state {
      display: flex; flex-direction: column;
      align-items: center; justify-content: center;
      text-align: center; padding: 40px 24px;
      height: 100%; gap: 10px;
    }
    .empty-icon { font-size: 48px; opacity: 0.4; }
    .empty-title { font-size: 16px; font-weight: 600; opacity: 0.7; }
    .empty-sub { font-size: 13px; color: var(--muted); }
    .suggested-qs {
      display: flex; flex-direction: column;
      gap: 8px; margin-top: 8px;
      width: 100%; max-width: 360px;
    }
    .suggested-q {
      background: var(--surface2);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 10px 14px;
      font-size: 12px;
      color: var(--text);
      cursor: pointer;
      text-align: left;
      transition: all 0.15s;
    }
    .suggested-q:hover {
      border-color: var(--accent);
      background: var(--accent-dim);
    }
  `]
})
export class EmptyStateComponent {
  @Output() questionSelected = new EventEmitter<string>();
  suggestions = [
    'What are the key findings of this document?',
    'Summarize the main points',
    'What conclusions does the author make?'
  ];
}
