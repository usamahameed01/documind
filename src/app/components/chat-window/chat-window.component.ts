import { Component, ElementRef, EventEmitter, Input, OnChanges, Output, SimpleChanges, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Message, SourceSelection } from '../../models/chat.models';
import { IconComponent } from '../icon/icon.component';
import { MessageBubbleComponent } from '../message-bubble/message-bubble.component';

const SUGGESTIONS = [
  'Summarize the main points',
  'What are the key findings of this document?',
  'What conclusions does the author make?'
];

@Component({
  selector: 'app-chat-window',
  standalone: true,
  imports: [FormsModule, IconComponent, MessageBubbleComponent],
  templateUrl: './chat-window.component.html',
  styleUrl: './chat-window.component.scss'
})
export class ChatWindowComponent implements OnChanges {
  @Input() messages: Message[] = [];
  @Input() isLoading = false;
  @Input() docName = '';
  @Input() chunkCount = 0;
  @Input() questionsLeft = 0;
  @Input() source: SourceSelection | null = null;
  @Output() messageSent = new EventEmitter<string>();
  @Output() regenerate = new EventEmitter<Message>();
  @Output() citeClicked = new EventEmitter<{ message: Message; page: number }>();
  @Output() toggleSources = new EventEmitter<void>();
  @Output() menuClicked = new EventEmitter<void>();
  @Output() uploadRequested = new EventEmitter<void>();
  @ViewChild('scroller') scroller?: ElementRef<HTMLElement>;
  @ViewChild('input') input?: ElementRef<HTMLTextAreaElement>;

  readonly suggestions = SUGGESTIONS;
  inputText = '';

  get lastAiId(): string | null {
    for (let i = this.messages.length - 1; i >= 0; i--) {
      if (this.messages[i].role === 'ai') return this.messages[i].id;
    }
    return null;
  }

  get hasSources(): boolean {
    return this.messages.some(m => m.role === 'ai' && !m.isError && (m.sourcePages?.length ?? 0) > 0);
  }

  get outOfQuestions(): boolean {
    return this.questionsLeft <= 0;
  }

  get placeholder(): string {
    if (this.outOfQuestions) return "You've used today's questions. They reset at midnight.";
    return this.messages.length ? 'Ask a follow-up question…' : `Ask anything about ${this.docName}…`;
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['messages'] || changes['isLoading']) {
      setTimeout(() => this.scrollToBottom(), 0);
    }
  }

  sendMessage(text = this.inputText): void {
    const q = text.trim();
    if (!q || this.isLoading || this.outOfQuestions) return;
    this.messageSent.emit(q);
    this.inputText = '';
    if (this.input) this.input.nativeElement.style.height = 'auto';
  }

  onKeydown(e: KeyboardEvent): void {
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      this.sendMessage();
    }
  }

  autoResize(e: Event): void {
    const el = e.target as HTMLTextAreaElement;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 160) + 'px';
  }

  activePageFor(m: Message): number | null {
    return this.source?.messageId === m.id ? this.source.page : null;
  }

  private scrollToBottom(): void {
    const el = this.scroller?.nativeElement;
    if (el) el.scrollTop = el.scrollHeight;
  }
}
