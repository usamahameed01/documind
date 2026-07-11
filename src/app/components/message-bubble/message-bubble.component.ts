import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-message-bubble',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="msg-wrapper" [class.user]="role === 'user'" [class.ai]="role === 'ai'">
      <div class="msg-avatar">{{ role === 'user' ? 'U' : '🤖' }}</div>
      <div class="msg-content">
        <div class="msg-label">{{ role === 'user' ? 'You' : 'DocuMind' }}</div>
        <div class="msg-bubble">
          @if (isLoading) {
            <div class="thinking-dots">
              <div class="dot"></div>
              <div class="dot"></div>
              <div class="dot"></div>
            </div>
          } @else {
            <span>{{ text }}</span>
          }
        </div>
        @if (role === 'ai' && sourcePages.length > 0 && !isLoading) {
          <div class="source-chips">
            @for (page of sourcePages; track page) {
              <span class="chip">📄 Page {{ page }}</span>
            }
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .msg-wrapper {
      display: flex;
      gap: 10px;
      animation: fadeSlideUp 0.2s ease;
    }
    .msg-wrapper.user { flex-direction: row-reverse; }

    .msg-avatar {
      width: 32px; height: 32px;
      border-radius: 8px;
      display: flex; align-items: center; justify-content: center;
      font-size: 14px; flex-shrink: 0; font-weight: 700;
    }
    .user .msg-avatar { background: var(--accent); color: #1A1410; }
    .ai .msg-avatar { background: var(--surface2); border: 1px solid var(--border); }

    .msg-content { max-width: calc(100% - 80px); }
    .msg-label {
      font-size: 10px; font-weight: 600;
      text-transform: uppercase; letter-spacing: 0.5px;
      margin-bottom: 4px; opacity: 0.6;
    }
    .user .msg-label { text-align: right; }
    .ai .msg-label { color: var(--accent); opacity: 1; }

    .msg-bubble {
      padding: 10px 14px;
      border-radius: 12px;
      font-size: 13px;
      line-height: 1.6;
      white-space: pre-wrap;
    }
    .user .msg-bubble {
      background: var(--accent);
      color: #1A1410;
      font-weight: 500;
      border-radius: 12px 12px 4px 12px;
    }
    .ai .msg-bubble {
      background: var(--surface2);
      border: 1px solid var(--border);
      border-radius: 12px 12px 12px 4px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 12.5px;
    }

    .thinking-dots { display: flex; gap: 4px; padding: 4px 0; }
    .dot {
      width: 6px; height: 6px;
      background: var(--accent);
      border-radius: 50%;
      animation: bounce 1.2s infinite;
    }
    .dot:nth-child(2) { animation-delay: 0.2s; }
    .dot:nth-child(3) { animation-delay: 0.4s; }

    .source-chips { display: flex; gap: 6px; margin-top: 8px; flex-wrap: wrap; }
    .chip {
      font-size: 10px; font-weight: 500;
      background: var(--accent-dim);
      color: var(--accent);
      border: 1px solid var(--accent-glow);
      padding: 2px 8px; border-radius: 10px;
    }
  `]
})
export class MessageBubbleComponent {
  @Input() role: 'user' | 'ai' = 'user';
  @Input() text: string = '';
  @Input() sourcePages: number[] = [];
  @Input() isLoading: boolean = false;
}
