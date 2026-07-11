import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RecentDoc } from '../../models/chat.models';

@Component({
  selector: 'app-document-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="doc-list-section">
      <div class="section-label">Recent Documents</div>
      @if (docs.length === 0) {
        <div class="empty-docs">No documents yet. Upload a PDF to start.</div>
      } @else {
        <div class="doc-list">
          @for (doc of docs; track doc.sessionId) {
            <div
              class="doc-item"
              [class.active]="activeSessionId === doc.sessionId"
              (click)="docSelected.emit(doc)">
              <span class="doc-emoji">📄</span>
              <div class="doc-info">
                <div class="doc-name">{{ doc.filename }}</div>
                <div class="doc-meta">{{ doc.chunks }} chunks</div>
              </div>
            </div>
          }
        </div>
      }
    </div>
  `,
  styles: [`
    .doc-list-section { padding: 16px; }
    .section-label {
      font-size: 10px; font-weight: 600; color: var(--muted);
      text-transform: uppercase; letter-spacing: 1px; margin-bottom: 10px;
    }
    .empty-docs { font-size: 12px; color: var(--muted); text-align: center; padding: 16px 0; }
    .doc-list { display: flex; flex-direction: column; gap: 6px; }
    .doc-item {
      display: flex; align-items: center; gap: 8px;
      padding: 8px 10px; border-radius: 8px;
      cursor: pointer; transition: background 0.15s;
      border: 1px solid transparent;
    }
    .doc-item:hover { background: var(--surface2); }
    .doc-item.active {
      background: var(--accent-dim);
      border-color: var(--accent-glow);
    }
    .doc-emoji { font-size: 16px; flex-shrink: 0; }
    .doc-info { flex: 1; min-width: 0; }
    .doc-name {
      font-size: 12px; font-weight: 500;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .doc-meta { font-size: 10px; color: var(--muted); margin-top: 2px; }
  `]
})
export class DocumentListComponent {
  @Input() docs: RecentDoc[] = [];
  @Input() activeSessionId: string | null = null;
  @Output() docSelected = new EventEmitter<RecentDoc>();
}
