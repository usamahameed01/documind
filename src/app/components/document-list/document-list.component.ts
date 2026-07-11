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
    .doc-list-section { padding: 14px 16px; }
    .section-label {
      font-size: 10px; font-weight: 600; color: var(--muted);
      text-transform: uppercase; letter-spacing: 1px; margin-bottom: 10px;
    }
    .empty-docs {
      font-size: 11px; color: var(--muted);
      text-align: center; padding: 20px 0; line-height: 1.6;
    }
    .doc-list { display: flex; flex-direction: column; gap: 2px; }
    .doc-item {
      display: flex; align-items: center; gap: 10px;
      padding: 8px 10px; border-radius: 10px;
      cursor: pointer; transition: all 0.15s;
      border: 1px solid transparent;
    }
    .doc-item:hover { background: rgba(255,255,255,0.04); }
    .doc-item.active {
      background: rgba(245,158,11,0.08);
      border-color: rgba(245,158,11,0.25);
      backdrop-filter: blur(10px);
    }
    .doc-emoji {
      width: 30px; height: 30px;
      background: rgba(255,255,255,0.05);
      border: 1px solid rgba(255,255,255,0.06);
      border-radius: 8px;
      display: flex; align-items: center; justify-content: center;
      font-size: 13px; flex-shrink: 0;
    }
    .doc-item.active .doc-emoji {
      background: rgba(245,158,11,0.15);
      border-color: rgba(245,158,11,0.2);
    }
    .doc-info { flex: 1; min-width: 0; }
    .doc-name {
      font-size: 11px; font-weight: 500; color: #E0E0E0;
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
