import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RecentDoc } from '../../models/chat.models';
import { DAILY_QUESTION_LIMIT } from '../../services/chat-store.service';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {
  @Input() docs: RecentDoc[] = [];
  @Input() activeSessionId: string | null = null;
  @Input() questionsLeft = DAILY_QUESTION_LIMIT;
  @Input() isUploading = false;
  @Input() backendWaking = false;
  @Output() uploadRequested = new EventEmitter<void>();
  @Output() docSelected = new EventEmitter<RecentDoc>();

  readonly limit = DAILY_QUESTION_LIMIT;
  readonly segments = Array.from({ length: DAILY_QUESTION_LIMIT }, (_, i) => i);

  /** Segments fill as questions are used, matching the design's meter. */
  isUsed(i: number): boolean {
    return i < this.limit - this.questionsLeft;
  }
}
