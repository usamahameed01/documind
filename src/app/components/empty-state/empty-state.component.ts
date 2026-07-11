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
      height: 100%; gap: 10px; flex: 1;
    }
    .empty-icon { font-size: 40px; opacity: 0.25; margin-bottom: 4px; }
    .empty-title { font-size: 15px; font-weight: 600; color: var(--text); opacity: 0.7; }
    .empty-sub { font-size: 12px; color: var(--muted); line-height: 1.5; }
    .suggested-qs {
      display: flex; flex-direction: column;
      gap: 6px; margin-top: 12px;
      width: 100%; max-width: 380px;
    }
    .suggested-q {
      background: var(--surface2);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 10px 14px;
      font-size: 12px; color: #AAAAAA;
      cursor: pointer; text-align: left;
      transition: all 0.15s;
    }
    .suggested-q:hover {
      border-color: var(--accent-border);
      background: var(--accent-dim);
      color: var(--text);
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
