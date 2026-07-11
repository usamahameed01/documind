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
  template: `
    <div class="chat-panel">
      <div class="chat-header">
        <div class="chat-header-info">
          <div class="chat-doc-name">{{ docName || 'No document selected' }}</div>
          @if (chunkCount > 0) {
            <div class="chat-chunk-badge">{{ chunkCount }} chunks indexed</div>
          }
        </div>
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
    .chat-panel {
      display: flex; flex-direction: column;
      height: 100%; overflow: hidden;
    }
    .chat-header {
      padding: 12px 24px;
      border-bottom: 1px solid var(--border);
      background: var(--surface);
      display: flex; align-items: center;
      min-height: 52px;
    }
    .chat-doc-name { font-size: 13px; font-weight: 600; }
    .chat-chunk-badge {
      font-size: 10px; color: var(--muted);
      background: var(--surface2);
      padding: 2px 8px; border-radius: 10px;
      margin-top: 4px; display: inline-block;
    }
    .messages-area {
      flex: 1; overflow-y: auto;
      padding: 20px;
      -webkit-overflow-scrolling: touch;
    }
    .messages-area::-webkit-scrollbar { width: 4px; }
    .messages-area::-webkit-scrollbar-thumb {
      background: var(--border); border-radius: 4px;
    }
    .messages-list { display: flex; flex-direction: column; gap: 16px; }
    .input-area {
      padding: 12px 20px;
      border-top: 1px solid var(--border);
      background: var(--surface);
    }
    .input-wrapper {
      display: flex; gap: 8px; align-items: flex-end;
      background: var(--surface2);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 8px 12px;
      transition: border-color 0.2s, box-shadow 0.2s;
    }
    .input-wrapper.focused {
      border-color: var(--accent);
      box-shadow: 0 0 0 3px var(--accent-glow);
    }
    textarea {
      flex: 1; background: transparent; border: none;
      outline: none; color: var(--text);
      font-family: 'Inter', sans-serif;
      font-size: 13px; resize: none;
      max-height: 120px; line-height: 1.5;
      min-height: 20px;
    }
    textarea::placeholder { color: var(--muted); }
    textarea:disabled { opacity: 0.5; cursor: not-allowed; }
    .send-btn {
      width: 34px; height: 34px; flex-shrink: 0;
      background: var(--accent); color: #1A1410;
      border: none; border-radius: 8px;
      cursor: pointer; font-size: 14px;
      display: flex; align-items: center; justify-content: center;
      transition: opacity 0.2s, transform 0.1s;
    }
    .send-btn:hover:not(:disabled) { opacity: 0.85; }
    .send-btn:active:not(:disabled) { transform: scale(0.95); }
    .send-btn:disabled { opacity: 0.4; cursor: not-allowed; }
    .input-hint {
      font-size: 10px; color: var(--muted);
      text-align: center; margin-top: 6px;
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
