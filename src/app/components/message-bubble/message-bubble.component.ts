import { Component, EventEmitter, Input, OnChanges, Output, signal } from '@angular/core';
import { Message } from '../../models/chat.models';
import { formatAnswer, isNotCovered } from '../../utils/format-answer';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-message-bubble',
  standalone: true,
  imports: [IconComponent],
  template: `
    @if (isLoading) {
      <div class="ai">
        <div class="label wordmark">documind<i>.</i></div>
        <div class="thinking" aria-label="Thinking"><span></span><span></span><span></span></div>
      </div>
    } @else if (message && message.role === 'user') {
      <div class="user"><div class="bubble">{{ message.text }}</div></div>
    } @else if (message) {
      <div class="ai">
        <div class="label wordmark">documind<i>.</i></div>

        @if (message.isError) {
          <div class="note error" role="alert">
            <app-icon name="alert" [size]="17" class="note-icon" />
            <div><div class="note-title">Couldn't answer that</div><div class="note-text">{{ message.text }}</div></div>
          </div>
        } @else if (notCovered) {
          <div class="note">
            <app-icon name="search" [size]="17" class="note-icon" />
            <div><div class="note-title">Not covered in this document</div><div class="note-text">{{ message.text }}</div></div>
          </div>
        } @else {
          <div class="prose" [innerHTML]="html"></div>
        }

        <div class="foot">
          @if (pages.length && !message.isError && !notCovered) {
            <div class="sources">
              @for (page of pages; track page; let i = $index) {
                <button class="source" [class.active]="activePage === page" (click)="citeClicked.emit(page)"
                        [attr.aria-label]="'Show source ' + (i + 1) + ', page ' + page">
                  <span class="cite">{{ i + 1 }}</span>Page {{ page }}
                </button>
              }
            </div>
          }
          <div class="actions">
            <button class="icon-btn" [title]="copied() ? 'Copied' : 'Copy'" aria-label="Copy answer" (click)="copy()">
              <app-icon [name]="copied() ? 'check' : 'copy'" [size]="15" />
            </button>
            @if (canRegenerate) {
              <button class="icon-btn" title="Regenerate" aria-label="Regenerate answer" (click)="regenerate.emit()">
                <app-icon name="refresh" [size]="15" />
              </button>
            }
          </div>
        </div>
      </div>
    }
  `,
  styles: [`
    :host { display: block; animation: fadeUp .2s ease; }
    .user { display: flex; justify-content: flex-end; }
    .bubble {
      max-width: min(520px, 85%); padding: 11px 16px;
      border-radius: 16px 16px 4px 16px; background: var(--bubble); border: 1px solid var(--line-2);
      font-size: 15px; line-height: 1.55; white-space: pre-wrap; overflow-wrap: anywhere;
    }
    .ai { display: flex; flex-direction: column; gap: 12px; }
    .label { font-size: 13px; letter-spacing: -0.03em; }
    .prose { font-size: 15.5px; line-height: 1.7; color: var(--text-body); text-wrap: pretty; overflow-wrap: anywhere; }
    .prose ::ng-deep p { margin: 0 0 12px; }
    .prose ::ng-deep p:last-child { margin-bottom: 0; }
    .prose ::ng-deep p + ul, .prose ::ng-deep p + ol { margin-top: -4px; }
    .prose ::ng-deep ul, .prose ::ng-deep ol { margin: 0 0 12px; padding-left: 20px; display: flex; flex-direction: column; gap: 6px; }
    .prose ::ng-deep ul:last-child, .prose ::ng-deep ol:last-child { margin-bottom: 0; }
    .prose ::ng-deep ul { list-style: disc; }
    .prose ::ng-deep ol { list-style: decimal; }
    .prose ::ng-deep li::marker { color: var(--faint); }
    .prose ::ng-deep strong { color: var(--text-strong); font-weight: 600; }
    .prose ::ng-deep code { font: 13.5px var(--mono); padding: 1px 5px; border-radius: 4px; background: var(--raise); }
    .note { display: flex; gap: 12px; padding: 14px 16px; border-radius: 12px; border: 1px dashed #36322C; background: var(--rail); }
    .note-icon { color: var(--muted-2); padding-top: 2px; }
    .note-title { font-size: 14px; font-weight: 500; margin-bottom: 3px; }
    .note-text { font-size: 14.5px; line-height: 1.6; color: var(--muted); }
    .note.error { border-style: solid; border-color: rgba(229,119,111,.3); }
    .note.error .note-icon { color: var(--error); }
    .foot { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
    .sources { display: flex; gap: 8px; flex-wrap: wrap; }
    .source {
      display: flex; align-items: center; gap: 8px; height: 30px; padding: 0 10px 0 6px;
      border-radius: 8px; border: 1px solid var(--line-2); background: var(--card);
      font-size: 12.5px; color: var(--text-2); transition: background .15s, border-color .15s;
    }
    .source:hover { background: var(--raise); }
    .source.active { border-color: var(--accent); }
    .actions { display: flex; gap: 2px; margin-left: auto; }
    .thinking { display: flex; gap: 5px; padding: 8px 0; }
    .thinking span { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); animation: pulse 1.2s infinite; }
    .thinking span:nth-child(2) { animation-delay: .2s; }
    .thinking span:nth-child(3) { animation-delay: .4s; }
    @media (max-width: 767px) {
      .bubble { padding: 10px 14px; line-height: 1.5; }
      .prose { font-size: 15px; line-height: 1.6; }
      .source { height: 36px; padding: 0 12px 0 8px; font-size: 13px; }
    }
  `]
})
export class MessageBubbleComponent implements OnChanges {
  @Input() message?: Message;
  @Input() isLoading = false;
  /** Page of this message's source currently open in the panel, if any. */
  @Input() activePage: number | null = null;
  @Input() canRegenerate = false;
  @Output() citeClicked = new EventEmitter<number>();
  @Output() regenerate = new EventEmitter<void>();

  html = '';
  notCovered = false;
  pages: number[] = [];
  copied = signal(false);

  ngOnChanges(): void {
    if (!this.message || this.message.role !== 'ai') return;
    this.html = formatAnswer(this.message.text);
    this.pages = [...new Set(this.message.sourcePages ?? [])].sort((a, b) => a - b);
    this.notCovered = !this.message.isError && isNotCovered(this.message.text);
  }

  async copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.message?.text ?? "");
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 1500);
    } catch {
      /* clipboard unavailable (insecure context); ignore */
    }
  }
}
