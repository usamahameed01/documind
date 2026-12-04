import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { IconComponent } from '../icon/icon.component';

/** Large drop target. On phones it becomes a "Choose a PDF" button, since drag and drop isn't available. */
@Component({
  selector: 'app-upload-zone',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './upload-zone.component.html',
  styles: [`
    .zone {
      position: relative; width: 100%;
      display: flex; flex-direction: column; align-items: center; gap: 14px;
      padding: 40px 24px; border-radius: 16px;
      border: 1.5px dashed var(--dash); background: #131210;
      transition: border-color .15s, background .15s;
    }
    .zone:not(.busy):hover, .zone.dragging { border-color: var(--accent); background: #16140F; }
    .zone.busy { cursor: progress; }
    .zone-icon {
      width: 48px; height: 48px; border-radius: 12px;
      display: grid; place-items: center;
      background: var(--raise); border: 1px solid var(--line-2); color: var(--accent);
    }
    .zone-title { font-size: 15.5px; font-weight: 500; text-align: center; }
    .zone-title em { font-style: normal; color: var(--accent); }
    .zone-sub { font-size: 13px; color: var(--muted-2); text-align: center; line-height: 1.5; }
    .zone-sub.waking { color: var(--accent); }
    .mobile-btn { display: none; width: 100%; height: 48px; border-radius: 12px; font-size: 15px; }
    .error {
      display: flex; gap: 10px; align-items: flex-start; margin-top: 12px;
      padding: 11px 14px; border-radius: 10px;
      border: 1px solid rgba(229,119,111,.3); background: rgba(229,119,111,.08);
      color: var(--error); font-size: 13.5px; line-height: 1.5;
    }
    @media (max-width: 767px) {
      .zone { padding: 24px 20px; }
      .zone-icon { width: 44px; height: 44px; }
      .zone-title.idle { display: none; }
      .mobile-btn { display: inline-flex; }
    }
  `]
})
export class UploadZoneComponent {
  @Input() isUploading = false;
  @Input() backendWaking = false;
  @Input() errorMessage: string | null = null;
  @Output() fileDropped = new EventEmitter<File>();
  @Output() browse = new EventEmitter<void>();

  isDragging = signal(false);

  get busy(): boolean {
    return this.isUploading || this.backendWaking;
  }

  onClick(): void {
    if (!this.busy) this.browse.emit();
  }

  onDragOver(e: DragEvent): void {
    e.preventDefault();
    if (!this.busy) this.isDragging.set(true);
  }

  onDrop(e: DragEvent): void {
    e.preventDefault();
    this.isDragging.set(false);
    const file = e.dataTransfer?.files[0];
    if (file && !this.busy) this.fileDropped.emit(file);
  }
}
