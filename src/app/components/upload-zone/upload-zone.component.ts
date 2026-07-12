import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-upload-zone',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="upload-section">
      <div class="section-label">Upload</div>

      @if (!uploadedFile()) {
        <div
          class="upload-zone"
          [class.active]="isDragging()"
          (dragleave)="isDragging.set(false)"
          (dragover)="onDragOver($event)"
          (drop)="onDrop($event)"
          (click)="fileInput.click()">
          @if (isUploading) {
            <div class="upload-spinner-overlay">
              <div class="spinner"></div>
            </div>
          }
          <div class="upload-icon-wrap">⬆</div>
          <div class="upload-main">Drop your PDF here</div>
          <div class="upload-sub">Supports any PDF up to 50MB</div>
          <button
            class="upload-btn"
            [disabled]="backendWaking"
            (click)="fileInput.click(); $event.stopPropagation()">
            @if (backendWaking) {
              <span class="wake-spinner"></span> Starting up...
            } @else {
              ↑ Choose File
            }
          </button>
        </div>
        <div class="demo-notice">
          📌 Demo limits: 1 upload · 5 questions per day · max 5MB · max 10 pages
        </div>
        @if (backendWaking) {
          <div class="waking-notice">⏳ Waking up the demo server, this takes about 20-30 seconds on first load...</div>
        }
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

      @if (errorMessage) {
        <div class="upload-error">
          ⚠️ {{ errorMessage }}
        </div>
      }
    </div>
  `,
  styles: [`
    .upload-section { padding: 16px; border-bottom: 1px solid var(--border); }
    .section-label {
      font-size: 10px; font-weight: 600; color: var(--muted);
      text-transform: uppercase; letter-spacing: 1px; margin-bottom: 10px;
    }
    .upload-zone {
      position: relative;
      background: rgba(255,255,255,0.02);
      border: 1.5px dashed rgba(255,255,255,0.12);
      backdrop-filter: blur(8px);
      border-radius: 14px;
      padding: 24px 16px;
      text-align: center;
      cursor: pointer;
      transition: all 0.25s;
      overflow: hidden;
    }
    .upload-spinner-overlay {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(12,12,12,0.6);
      backdrop-filter: blur(2px);
      border-radius: 14px;
      z-index: 2;
    }
    .spinner {
      width: 26px; height: 26px;
      border: 2.5px solid rgba(245,158,11,0.2);
      border-top-color: #F59E0B;
      border-radius: 50%;
      animation: spin 0.7s linear infinite;
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    .upload-zone::before {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(ellipse at 50% 0%, rgba(245,158,11,0.08) 0%, transparent 70%);
      opacity: 0;
      transition: opacity 0.3s;
      pointer-events: none;
    }
    .upload-zone:hover, .upload-zone.active {
      border-color: rgba(245,158,11,0.5);
      background: rgba(245,158,11,0.04);
    }
    .upload-zone:hover::before, .upload-zone.active::before {
      opacity: 1;
    }
    .upload-zone:hover .upload-icon-wrap {
      background: #F59E0B;
      color: #0C0C0C;
      border-color: transparent;
      box-shadow: 0 6px 16px rgba(245,158,11,0.35);
      transform: scale(1.05);
    }
    .upload-icon-wrap {
      width: 44px; height: 44px;
      background: rgba(255,255,255,0.06);
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 11px;
      display: flex; align-items: center; justify-content: center;
      margin: 0 auto 12px;
      font-size: 18px;
      transition: all 0.25s;
      color: var(--muted);
    }
    .upload-main { font-size: 12px; font-weight: 600; color: var(--text); margin-bottom: 4px; }
    .upload-sub { font-size: 11px; color: var(--muted); margin-bottom: 14px; }
    .upload-btn {
      display: inline-flex; align-items: center; gap: 6px;
      padding: 7px 16px;
      background: linear-gradient(135deg, #F59E0B, #E8940A); color: #0C0C0C;
      border: none; border-radius: 8px;
      box-shadow: 0 4px 14px rgba(245,158,11,0.3);
      font-size: 11px; font-weight: 700;
      cursor: pointer; font-family: 'Inter', sans-serif;
      letter-spacing: 0.2px;
      transition: opacity 0.15s;
    }
    .upload-btn:hover { opacity: 0.9; }
    .file-card {
      display: flex; align-items: center; gap: 10px;
      background: var(--surface2);
      border: 1px solid var(--border);
      border-radius: 10px; padding: 10px 12px;
    }
    .file-icon { font-size: 20px; }
    .file-info { flex: 1; min-width: 0; }
    .file-name {
      font-size: 11px; font-weight: 600;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      color: var(--text);
    }
    .file-meta { font-size: 10px; color: var(--muted); margin-top: 2px; }
    .file-status {
      font-size: 9px; font-weight: 700;
      color: var(--success);
      background: rgba(34, 197, 94, 0.08);
      padding: 3px 8px; border-radius: 10px; white-space: nowrap;
    }
    .demo-notice {
      margin-top: 10px;
      font-size: 10px;
      color: var(--muted);
      text-align: center;
      line-height: 1.5;
    }
    .waking-notice {
      margin-top: 8px;
      font-size: 10px;
      color: var(--accent);
      text-align: center;
      line-height: 1.5;
    }
    .wake-spinner {
      display: inline-block;
      width: 10px; height: 10px;
      border: 1.5px solid rgba(12,12,12,0.3);
      border-top-color: #0C0C0C;
      border-radius: 50%;
      animation: spin 0.6s linear infinite;
      margin-right: 4px;
    }
    .upload-btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
    .upload-error {
      margin-top: 10px;
      padding: 10px 12px;
      background: rgba(239, 68, 68, 0.08);
      border: 1px solid rgba(239, 68, 68, 0.2);
      border-radius: 8px;
      font-size: 11px;
      color: #EF4444;
      line-height: 1.5;
    }
  `]
})
export class UploadZoneComponent {
  @Input() isUploading = false;
  @Input() backendWaking: boolean = false;
  @Input() set errorMessage(msg: string | null) {
    this._errorMessage = msg;
    if (msg) {
      this.uploadedFile.set(null);
    }
  }
  get errorMessage(): string | null {
    return this._errorMessage;
  }
  private _errorMessage: string | null = null;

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
