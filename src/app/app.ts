import { Component, OnInit, signal } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { UploadZoneComponent } from './components/upload-zone/upload-zone.component';
import { DocumentListComponent } from './components/document-list/document-list.component';
import { ChatWindowComponent } from './components/chat-window/chat-window.component';
import { ChatStoreService } from './services/chat-store.service';
import { PdfQaService } from './services/pdf-qa.service';
import { RecentDoc } from './models/chat.models';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, UploadZoneComponent, DocumentListComponent, ChatWindowComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  uploadErrorMsg = signal<string | null>(null);

  constructor(
    protected chatStore: ChatStoreService,
    private pdfQaService: PdfQaService
  ) {}

  ngOnInit(): void {
    this.chatStore.loadRecentDocs();
    this.pingBackend();
  }

  pingBackend(): void {
    this.chatStore.backendWaking.set(true);

    this.pdfQaService.pingHealth().subscribe({
      next: (res) => {
        if (res) {
          this.chatStore.backendReady.set(true);
          this.chatStore.backendWaking.set(false);
        } else {
          // First ping failed/timed out, retry after 5 seconds (server likely waking up)
          setTimeout(() => this.retryPing(), 5000);
        }
      },
      error: () => {
        setTimeout(() => this.retryPing(), 5000);
      }
    });
  }

  retryPing(): void {
    this.pdfQaService.pingHealth().subscribe({
      next: (res) => {
        if (res) {
          this.chatStore.backendReady.set(true);
          this.chatStore.backendWaking.set(false);
        } else {
          setTimeout(() => this.retryPing(), 5000);
        }
      },
      error: () => {
        setTimeout(() => this.retryPing(), 5000);
      }
    });
  }

  onFileSelected(file: File): void {
    this.uploadErrorMsg.set(null);
    this.chatStore.setLoading(true);
    this.pdfQaService.uploadPdf(file).subscribe({
      next: (res) => {
        this.chatStore.setActiveDoc(res.session_id, res.filename, res.chunks);
        this.chatStore.switchTab('chat');
        this.chatStore.setLoading(false);
      },
      error: (err: Error) => {
        this.uploadErrorMsg.set(err.message);
        this.chatStore.setLoading(false);
      }
    });
  }

  onDocSelected(doc: RecentDoc): void {
    this.chatStore.setActiveDoc(doc.sessionId, doc.filename, doc.chunks);
    this.chatStore.switchTab('chat');
  }

  onMessageSent(question: string): void {
    const sessionId = this.chatStore.activeSessionId();
    if (!sessionId) return;

    this.chatStore.addUserMessage(question);
    this.chatStore.setLoading(true);

    this.pdfQaService.askQuestion(sessionId, question).subscribe({
      next: (res) => {
        this.chatStore.addAiMessage(res.answer, res.source_pages);
        this.chatStore.setLoading(false);
      },
      error: (err: Error) => {
        this.chatStore.addAiMessage(err.message, []);
        this.chatStore.setLoading(false);
      }
    });
  }
}
