import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ChatWindowComponent } from './components/chat-window/chat-window.component';
import { EmptyStateComponent, SAMPLE_PDF } from './components/empty-state/empty-state.component';
import { IconComponent } from './components/icon/icon.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { SourcePanelComponent } from './components/source-panel/source-panel.component';
import { ApiError, Message, RecentDoc } from './models/chat.models';
import { ChatStoreService, DAILY_QUESTION_LIMIT } from './services/chat-store.service';
import { PdfQaService } from './services/pdf-qa.service';

const MAX_FILE_BYTES = 5 * 1024 * 1024;

@Component({
  selector: 'app-root',
  imports: [ChatWindowComponent, EmptyStateComponent, IconComponent, SidebarComponent, SourcePanelComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  @ViewChild('picker') picker!: ElementRef<HTMLInputElement>;
  readonly limit = DAILY_QUESTION_LIMIT;

  constructor(
    protected chatStore: ChatStoreService,
    private pdfQaService: PdfQaService
  ) {}

  ngOnInit(): void {
    this.chatStore.loadRecentDocs();
    this.chatStore.loadUsage();
    this.pingBackend();
  }

  /** The demo server sleeps when idle; keep pinging until it answers. */
  private pingBackend(): void {
    this.chatStore.backendWaking.set(true);
    this.pdfQaService.pingHealth().subscribe({
      next: res => {
        if (res) {
          this.chatStore.backendReady.set(true);
          this.chatStore.backendWaking.set(false);
        } else {
          setTimeout(() => this.pingBackend(), 5000);
        }
      },
      error: () => setTimeout(() => this.pingBackend(), 5000)
    });
  }

  pickFile(): void {
    if (this.chatStore.isUploading() || this.chatStore.backendWaking()) return;
    this.chatStore.drawerOpen.set(false);
    this.picker.nativeElement.value = '';
    this.picker.nativeElement.click();
  }

  onPicked(e: Event): void {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (file) this.upload(file);
  }

  upload(file: File, thenAsk?: string): void {
    const problem = validate(file);
    if (problem) {
      this.chatStore.uploadError.set(problem);
      return;
    }

    this.chatStore.uploadError.set(null);
    this.chatStore.isUploading.set(true);
    this.pdfQaService.uploadPdf(file).subscribe({
      next: res => {
        this.chatStore.isUploading.set(false);
        this.chatStore.setActiveDoc(res.session_id, res.filename, res.chunks, file);
        if (thenAsk) this.ask(thenAsk);
      },
      error: (err: Error) => {
        this.chatStore.isUploading.set(false);
        this.chatStore.uploadError.set(err.message);
      }
    });
  }

  openSample(question: string | null): void {
    this.chatStore.uploadError.set(null);
    this.chatStore.isUploading.set(true);
    fetch(SAMPLE_PDF.url)
      .then(r => {
        if (!r.ok) throw new Error();
        return r.blob();
      })
      .then(blob => {
        this.chatStore.isUploading.set(false);
        this.upload(new File([blob], SAMPLE_PDF.name, { type: 'application/pdf' }), question ?? undefined);
      })
      .catch(() => {
        this.chatStore.isUploading.set(false);
        this.chatStore.uploadError.set("Couldn't load the sample PDF. Please try again.");
      });
  }

  onDocSelected(doc: RecentDoc): void {
    this.chatStore.setActiveDoc(doc.sessionId, doc.filename, doc.chunks);
  }

  ask(question: string): void {
    if (!this.chatStore.activeSessionId()) return;
    this.chatStore.addUserMessage(question);
    this.requestAnswer(question);
  }

  onRegenerate(message: Message): void {
    if (!message.question) return;
    this.chatStore.removeMessage(message.id);
    this.requestAnswer(message.question);
  }

  toggleSources(): void {
    if (this.chatStore.source()) {
      this.chatStore.closeSource();
      return;
    }
    const last = [...this.chatStore.messages()]
      .reverse()
      .find(m => m.role === 'ai' && !m.isError && m.sourcePages?.length);
    if (last) {
      const pages = [...last.sourcePages!].sort((a, b) => a - b);
      this.chatStore.openSource(last.id, pages, pages[0]);
    }
  }

  private requestAnswer(question: string): void {
    const sessionId = this.chatStore.activeSessionId();
    if (!sessionId) return;

    this.chatStore.isAsking.set(true);
    this.pdfQaService.askQuestion(sessionId, question).subscribe({
      next: res => {
        this.chatStore.recordQuestion();
        this.chatStore.addAiMessage(res.answer, res.source_pages ?? [], question);
        this.chatStore.isAsking.set(false);
      },
      error: (err: Error) => {
        if (err instanceof ApiError && err.status === 429) this.chatStore.markLimitReached();
        this.chatStore.addAiMessage(err.message, [], question, true);
        this.chatStore.isAsking.set(false);
      }
    });
  }
}

function validate(file: File): string | null {
  const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
  if (!isPdf) return 'That file isn’t a PDF. Choose a .pdf file to continue.';
  if (file.size > MAX_FILE_BYTES) return `That PDF is ${(file.size / 1024 / 1024).toFixed(1)} MB. The demo accepts files up to 5 MB.`;
  return null;
}
