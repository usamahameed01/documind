import { Component, OnInit } from '@angular/core';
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
  constructor(
    protected chatStore: ChatStoreService,
    private pdfQaService: PdfQaService
  ) {}

  ngOnInit(): void {
    this.chatStore.loadRecentDocs();
  }

  onFileSelected(file: File): void {
    this.chatStore.setLoading(true);
    this.pdfQaService.uploadPdf(file).subscribe({
      next: (res) => {
        this.chatStore.setActiveDoc(res.session_id, res.filename, res.chunks);
        this.chatStore.switchTab('chat');
        this.chatStore.setLoading(false);
      },
      error: (err) => {
        console.error('Upload failed:', err);
        this.chatStore.setLoading(false);
        alert('Failed to upload PDF. Please make sure the backend is running on localhost:8000');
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
      error: (err) => {
        console.error('Ask failed:', err);
        const message = err?.status === 404
          ? 'This document session may have expired. Please re-upload.'
          : 'Sorry, something went wrong. Please try again.';
        this.chatStore.addAiMessage(message, []);
        this.chatStore.setLoading(false);
      }
    });
  }
}
