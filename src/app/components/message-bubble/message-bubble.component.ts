import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-message-bubble',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="msg-wrapper" [class.user]="role === 'user'" [class.ai]="role === 'ai'">
      <div class="msg-avatar">{{ role === 'user' ? 'U' : '✦' }}</div>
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
              <span class="chip">↗ Page {{ page }}</span>
            }
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .msg-wrapper {
      display: flex; gap: 10px;
      animation: fadeSlideUp 0.2s ease;
    }
    .msg-wrapper.user { flex-direction: row-reverse; }
    .msg-avatar {
      width: 28px; height: 28px;
      border-radius: 8px;
      display: flex; align-items: center; justify-content: center;
      font-size: 11px; font-weight: 700; flex-shrink: 0;
    }
    .user .msg-avatar {
      background: linear-gradient(135deg, #F59E0B, #D97706);
      box-shadow: 0 4px 10px rgba(245,158,11,0.25);
      color: #0C0C0C;
    }
    .ai .msg-avatar {
      background: rgba(255,255,255,0.05);
      border: 1px solid rgba(255,255,255,0.08);
      color: var(--muted); font-size: 13px;
    }
    .msg-content { max-width: 75%; }
    .msg-label {
      font-size: 9px; font-weight: 700;
      text-transform: uppercase; letter-spacing: 0.8px;
      margin-bottom: 5px; color: var(--muted);
    }
    .user .msg-label { text-align: right; }
    .ai .msg-label { color: var(--accent); }
    .msg-bubble {
      padding: 11px 14px;
      border-radius: 12px;
      font-size: 12.5px;
      line-height: 1.65;
      white-space: pre-wrap;
    }
    .user .msg-bubble {
      background: linear-gradient(135deg, #F59E0B, #E8940A); color: #0C0C0C;
      border-radius: 12px 12px 3px 12px;
      box-shadow: 0 4px 14px rgba(245,158,11,0.2);
      font-weight: 500;
    }
    .ai .msg-bubble {
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.08);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border-radius: 12px 12px 12px 3px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 11.5px; color: #D0D0D0;
    }
    .thinking-dots { display: flex; gap: 4px; padding: 2px 0; }
    .dot {
      width: 5px; height: 5px;
      background: var(--accent); border-radius: 50%;
      animation: bounce 1.2s infinite;
    }
    .dot:nth-child(2) { animation-delay: 0.2s; }
    .dot:nth-child(3) { animation-delay: 0.4s; }
    .source-chips { display: flex; gap: 5px; margin-top: 8px; flex-wrap: wrap; }
    .chip {
      display: inline-flex; align-items: center; gap: 3px;
      font-size: 9px; font-weight: 600;
      color: var(--accent);
      background: rgba(245,158,11,0.08);
      border: 1px solid rgba(245,158,11,0.18);
      backdrop-filter: blur(6px);
      padding: 3px 8px; border-radius: 20px;
      letter-spacing: 0.3px;
    }
  `]
})
export class MessageBubbleComponent {
  @Input() role: 'user' | 'ai' = 'user';
  @Input() text: string = '';
  @Input() sourcePages: number[] = [];
  @Input() isLoading: boolean = false;
}
