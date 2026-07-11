import { Component, EventEmitter, Output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-upload-zone',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="upload-section">
      <div class="section-label">Upload PDF</div>

      @if (!uploadedFile()) {
        <div
          class="upload-zone"
          [class.active]="isDragging()"
          (dragover)="onDragOver($event)"
          (dragleave)="isDragging.set(false)"
          (drop)="onDrop($event)"
          (click)="fileInput.click()">
          <div class="upload-icon">⬆️</div>
          <div class="upload-title">Drop your PDF here</div>
          <div class="upload-sub">or click to browse</div>
          <button class="upload-btn" (click)="fileInput.click(); $event.stopPropagation()">
            Choose PDF
          </button>
        </div>
      } @else {
        <div class="file-card">
          <div class="file-icon">📄</div>
          <div class="file-info">
            <div class="file-name">{{ uploadedFile()!.name }}</div>
            <div class="file-meta">Selected</div>
          </div>
          <div class="file-status">✓ Ready</div>
        </div>
      }

      <input
        #fileInput
        type="file"
        accept=".pdf"
        style="display:none"
        (change)="onFileSelected($event)" />
    </div>
  `,
  styles: [`
    .upload-section { padding: 16px; border-bottom: 1px solid var(--border); }
    .section-label {
      font-size: 10px; font-weight: 600; color: var(--muted);
      text-transform: uppercase; letter-spacing: 1px; margin-bottom: 10px;
    }
    .upload-zone {
      border: 1.5px dashed var(--border);
      border-radius: 12px;
      padding: 20px 16px;
      text-align: center;
      cursor: pointer;
      transition: all 0.2s;
    }
    .upload-zone:hover, .upload-zone.active {
      border-color: var(--accent);
      background: var(--accent-dim);
      box-shadow: 0 0 20px var(--accent-glow);
    }
    .upload-icon { font-size: 24px; margin-bottom: 8px; }
    .upload-title { font-size: 13px; font-weight: 600; margin-bottom: 4px; }
    .upload-sub { font-size: 11px; color: var(--muted); margin-bottom: 12px; }
    .upload-btn {
      padding: 7px 16px;
      background: var(--accent);
      color: #1A1410;
      border: none;
      border-radius: 8px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      font-family: 'Inter', sans-serif;
    }
    .upload-btn:hover { opacity: 0.85; }
    .file-card {
      display: flex;
      align-items: center;
      gap: 10px;
      background: var(--surface2);
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 12px;
    }
    .file-icon { font-size: 24px; }
    .file-info { flex: 1; min-width: 0; }
    .file-name {
      font-size: 12px; font-weight: 600;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .file-meta { font-size: 10px; color: var(--muted); margin-top: 2px; }
    .file-status {
      font-size: 10px; font-weight: 600;
      color: var(--success);
      background: rgba(16,185,129,0.1);
      padding: 2px 8px; border-radius: 10px;
      white-space: nowrap;
    }
  `]
})
export class UploadZoneComponent {
  @Output() fileSelected = new EventEmitter<File>();
  isDragging = signal(false);
  uploadedFile = signal<File | null>(null);

  onDragOver(e: DragEvent) {
    e.preventDefault();
    this.isDragging.set(true);
  }

  onDrop(e: DragEvent) {
    e.preventDefault();
    this.isDragging.set(false);
    const file = e.dataTransfer?.files[0];
    if (file && file.type === 'application/pdf') {
      this.uploadedFile.set(file);
      this.fileSelected.emit(file);
    }
  }

  onFileSelected(e: Event) {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (file) {
      this.uploadedFile.set(file);
      this.fileSelected.emit(file);
    }
  }
}
