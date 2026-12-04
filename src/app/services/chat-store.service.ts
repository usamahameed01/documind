import { Injectable, computed, signal } from '@angular/core';
import { Message, RecentDoc, SourceSelection } from '../models/chat.models';

const STORAGE_KEY = 'documind_recent_docs';
const USAGE_KEY = 'documind_usage';
export const DAILY_QUESTION_LIMIT = 5;

@Injectable({ providedIn: 'root' })
export class ChatStoreService {
  messages = signal<Message[]>([]);
  activeSessionId = signal<string | null>(null);
  activeDocName = signal<string | null>(null);
  activeChunkCount = signal<number>(0);
  isAsking = signal<boolean>(false);
  isUploading = signal<boolean>(false);
  uploadError = signal<string | null>(null);
  recentDocs = signal<RecentDoc[]>([]);
  backendReady = signal<boolean>(false);
  backendWaking = signal<boolean>(true);

  /** Mobile/tablet navigation drawer. */
  drawerOpen = signal<boolean>(false);
  /** Citation open in the source panel, or null when the panel is closed. */
  source = signal<SourceSelection | null>(null);

  /** Questions used today, tracked locally to mirror the server's daily demo limit. */
  questionsUsed = signal<number>(0);
  questionsLeft = computed(() => Math.max(0, DAILY_QUESTION_LIMIT - this.questionsUsed()));

  /** Object URLs for PDFs uploaded in this browser session, keyed by session id. */
  private fileUrls = signal<Record<string, string>>({});
  activeFileUrl = computed(() => {
    const id = this.activeSessionId();
    return id ? this.fileUrls()[id] ?? null : null;
  });

  setActiveDoc(sessionId: string, filename: string, chunks: number, file?: File): void {
    if (file) {
      const urls = this.fileUrls();
      if (!urls[sessionId]) {
        this.fileUrls.set({ ...urls, [sessionId]: URL.createObjectURL(file) });
      }
    }

    this.activeSessionId.set(sessionId);
    this.activeDocName.set(filename);
    this.activeChunkCount.set(chunks);
    this.clearMessages();
    this.source.set(null);
    this.drawerOpen.set(false);

    const newDoc: RecentDoc = { sessionId, filename, chunks, uploadedAt: new Date() };
    const filtered = this.recentDocs().filter(d => d.sessionId !== sessionId);
    const updated = [newDoc, ...filtered].slice(0, 10);
    this.recentDocs.set(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }

  addUserMessage(text: string): void {
    this.messages.update(msgs => [
      ...msgs,
      { id: crypto.randomUUID(), role: 'user', text, timestamp: new Date() }
    ]);
  }

  addAiMessage(answer: string, sourcePages: number[], question: string, isError = false): void {
    this.messages.update(msgs => [
      ...msgs,
      { id: crypto.randomUUID(), role: 'ai', text: answer, sourcePages, question, isError, timestamp: new Date() }
    ]);
  }

  /** Removes an AI message so it can be regenerated in place at the end of the thread. */
  removeMessage(id: string): void {
    this.messages.update(msgs => msgs.filter(m => m.id !== id));
    if (this.source()?.messageId === id) this.source.set(null);
  }

  clearMessages(): void {
    this.messages.set([]);
  }

  openSource(messageId: string, pages: number[], page: number): void {
    this.source.set({ messageId, pages, page });
  }

  closeSource(): void {
    this.source.set(null);
  }

  loadRecentDocs(): void {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) this.recentDocs.set(JSON.parse(stored) as RecentDoc[]);
    } catch {
      this.recentDocs.set([]);
    }
  }

  loadUsage(): void {
    try {
      const stored = JSON.parse(localStorage.getItem(USAGE_KEY) || 'null');
      this.questionsUsed.set(stored?.date === today() ? stored.used : 0);
    } catch {
      this.questionsUsed.set(0);
    }
  }

  recordQuestion(): void {
    this.setUsage(this.questionsUsed() + 1);
  }

  /** The server says the daily limit is reached; sync the local meter. */
  markLimitReached(): void {
    this.setUsage(DAILY_QUESTION_LIMIT);
  }

  private setUsage(used: number): void {
    const clamped = Math.min(used, DAILY_QUESTION_LIMIT);
    this.questionsUsed.set(clamped);
    localStorage.setItem(USAGE_KEY, JSON.stringify({ date: today(), used: clamped }));
  }
}

function today(): string {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}
