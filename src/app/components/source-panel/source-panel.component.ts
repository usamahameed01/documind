import { Component, EventEmitter, HostListener, Input, OnChanges, Output } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { SourceSelection } from '../../models/chat.models';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-source-panel',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './source-panel.component.html',
  styleUrl: './source-panel.component.scss'
})
export class SourcePanelComponent implements OnChanges {
  @Input({ required: true }) source!: SourceSelection;
  /** Object URL of the uploaded PDF; null when the file isn't in this browser session. */
  @Input() fileUrl: string | null = null;
  @Input() docName = '';
  @Output() closed = new EventEmitter<void>();
  @Output() pagePicked = new EventEmitter<number>();

  pages: number[] = [];
  index = 0;
  frameUrl: SafeResourceUrl | null = null;
  fullUrl: string | null = null;

  constructor(private sanitizer: DomSanitizer) {}

  ngOnChanges(): void {
    this.pages = [...new Set(this.source.pages)].sort((a, b) => a - b);
    this.index = Math.max(0, this.pages.indexOf(this.source.page));
    if (this.fileUrl) {
      this.fullUrl = `${this.fileUrl}#page=${this.source.page}`;
      this.frameUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
        `${this.fileUrl}#page=${this.source.page}&toolbar=0&navpanes=0&view=FitH`
      );
    } else {
      this.fullUrl = this.frameUrl = null;
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closed.emit();
  }
}
