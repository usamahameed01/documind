import { Component, ElementRef, EventEmitter, Input,
  OnChanges, Output, ViewChild, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Message } from '../../models/chat.models';
import { MessageBubbleComponent } from '../message-bubble/message-bubble.component';
import { EmptyStateComponent } from '../empty-state/empty-state.component';

@Component({
  selector: 'app-chat-window',
  standalone: true,
  imports: [CommonModule, FormsModule, MessageBubbleComponent, EmptyStateComponent],
  host: { style: 'display: block; height: 100%;' },
  template: `
    <div class="chat-panel">
      <div class="chat-header">
        <div class="chat-header-info">
          <div class="chat-doc-icon">📄</div>
          <div>
            <div class="chat-doc-name">{{ docName || 'No document selected' }}</div>
            <div class="chat-doc-sub">{{ docName ? 'Ready to answer questions' : 'Upload a PDF to get started' }}</div>
          </div>
        </div>
        @if (chunkCount > 0) {
          <div class="chat-chunk-badge">{{ chunkCount }} chunks indexed</div>
        }
      </div>

      <div class="messages-area" #messagesArea>
        @if (messages.length === 0 && !isLoading) {
          <app-empty-state (questionSelected)="onSuggestedQuestion($event)" />
        } @else {
          <div class="messages-list">
            @for (msg of messages; track msg.id) {
              <app-message-bubble
                [role]="msg.role"
                [text]="msg.text"
                [sourcePages]="msg.sourcePages || []"
                [isLoading]="false" />
            }
            @if (isLoading) {
              <app-message-bubble
                role="ai"
                text=""
                [sourcePages]="[]"
                [isLoading]="true" />
            }
          </div>
        }
      </div>

      <div class="input-area">
        <div class="input-wrapper" [class.focused]="isFocused()">
          <textarea
            [(ngModel)]="inputText"
            placeholder="Ask a question about your PDF..."
            rows="1"
            [disabled]="isLoading || !docName"
            (keydown)="onKeydown($event)"
            (input)="autoResize($event)"
            (focus)="isFocused.set(true)"
            (blur)="isFocused.set(false)">
          </textarea>
          <button
            class="send-btn"
            [disabled]="isLoading || !inputText.trim() || !docName"
            (click)="sendMessage()">
            ➤
          </button>
        </div>
        <div class="input-hint">Enter to send · Shift+Enter for new line</div>
      </div>
    </div>
  `,
  styles: [`
    .chat-panel { display: flex; flex-direction: column; height: 100%; min-height: 0; overflow: hidden; }
    .chat-header {
      display: flex; align-items: center; justify-content: space-between;
      padding: 0 24px; height: 52px;
      background: rgba(17,17,17,0.5);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border-bottom: 1px solid rgba(255,255,255,0.06);
      flex-shrink: 0;
    }
    .chat-header-info { display: flex; align-items: center; gap: 10px; }
    .chat-doc-icon {
      width: 26px; height: 26px;
      background: rgba(245,158,11,0.12);
      border: 1px solid rgba(245,158,11,0.15);
      border-radius: 7px;
      display: flex; align-items: center; justify-content: center;
      font-size: 12px;
    }
    .chat-doc-name { font-size: 13px; font-weight: 600; color: var(--text); }
    .chat-doc-sub { font-size: 10px; color: var(--muted); margin-top: 1px; }
    .chat-chunk-badge {
      font-size: 10px; font-weight: 500; color: var(--muted);
      background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08);
      backdrop-filter: blur(8px);
      padding: 3px 10px; border-radius: 20px;
    }
    .messages-area {
      flex: 1; min-height: 0; overflow-y: auto; padding: 24px;
      -webkit-overflow-scrolling: touch;
      display: flex; flex-direction: column;
    }
    .messages-area::-webkit-scrollbar { width: 3px; }
    .messages-area::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }
    .messages-list { display: flex; flex-direction: column; gap: 20px; }
    .input-area {
      padding: 12px 20px 16px;
      border-top: 1px solid rgba(255,255,255,0.06);
      background: rgba(17,17,17,0.5);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      flex-shrink: 0;
    }
    .input-wrapper {
      display: flex; gap: 8px; align-items: flex-end;
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.1);
      backdrop-filter: blur(10px);
      border-radius: 12px; padding: 9px 12px;
      transition: border-color 0.2s, box-shadow 0.2s;
    }
    .input-wrapper.focused {
      border-color: rgba(245,158,11,0.4);
      box-shadow: 0 0 0 3px rgba(245,158,11,0.08);
    }
    textarea {
      flex: 1; background: transparent; border: none;
      outline: none; color: var(--text);
      font-family: 'Inter', sans-serif;
      font-size: 12.5px; resize: none;
      max-height: 120px; line-height: 1.5; min-height: 18px;
    }
    textarea::placeholder { color: var(--muted2); }
    textarea:disabled { opacity: 0.4; cursor: not-allowed; }
    .send-btn {
      width: 32px; height: 32px; flex-shrink: 0;
      background: linear-gradient(135deg, #F59E0B, #E8940A); color: #0C0C0C;
      border: none; border-radius: 8px;
      box-shadow: 0 4px 12px rgba(245,158,11,0.3);
      cursor: pointer; font-size: 13px; font-weight: 700;
      display: flex; align-items: center; justify-content: center;
      transition: all 0.15s;
    }
    .send-btn:hover:not(:disabled) { opacity: 0.9; transform: scale(1.03); }
    .send-btn:active:not(:disabled) { transform: scale(0.97); }
    .send-btn:disabled { opacity: 0.3; cursor: not-allowed; }
    .input-hint {
      font-size: 9px; color: var(--muted2);
      text-align: center; margin-top: 8px; letter-spacing: 0.2px;
    }
  `]
})
export class ChatWindowComponent implements OnChanges {
  @Input() messages: Message[] = [];
  @Input() isLoading = false;
  @Input() docName: string | null = null;
  @Input() chunkCount = 0;
  @Output() messageSent = new EventEmitter<string>();
  @ViewChild('messagesArea') messagesArea!: ElementRef;

  inputText = '';
  isFocused = signal(false);

  ngOnChanges() {
    setTimeout(() => this.scrollToBottom(), 50);
  }

  scrollToBottom() {
    if (this.messagesArea?.nativeElement) {
      this.messagesArea.nativeElement.scrollTop =
        this.messagesArea.nativeElement.scrollHeight;
    }
  }

  sendMessage() {
    const text = this.inputText.trim();
    if (!text || this.isLoading) return;
    this.messageSent.emit(text);
    this.inputText = '';
  }

  onKeydown(e: KeyboardEvent) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      this.sendMessage();
    }
  }

  autoResize(e: Event) {
    const el = e.target as HTMLTextAreaElement;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 120) + 'px';
  }

  onSuggestedQuestion(q: string) {
    this.inputText = q;
    this.sendMessage();
  }
}
