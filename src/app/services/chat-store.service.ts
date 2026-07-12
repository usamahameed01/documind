import { Injectable, signal } from '@angular/core';
import { Message, RecentDoc } from '../models/chat.models';

const STORAGE_KEY = 'documind_recent_docs';

@Injectable({ providedIn: 'root' })
export class ChatStoreService {
  messages = signal<Message[]>([]);
  activeSessionId = signal<string | null>(null);
  activeDocName = signal<string | null>(null);
  activeChunkCount = signal<number>(0);
  isLoading = signal<boolean>(false);
  recentDocs = signal<RecentDoc[]>([]);
  activeMobileTab = signal<'documents' | 'chat'>('documents');
  backendReady = signal<boolean>(false);
  backendWaking = signal<boolean>(true);

  setActiveDoc(sessionId: string, filename: string, chunks: number): void {
    this.activeSessionId.set(sessionId);
    this.activeDocName.set(filename);
    this.activeChunkCount.set(chunks);
    this.clearMessages();

    const newDoc: RecentDoc = {
      sessionId,
      filename,
      chunks,
      uploadedAt: new Date()
    };

    const current = this.recentDocs();
    const filtered = current.filter(d => d.sessionId !== sessionId);
    const updated = [newDoc, ...filtered].slice(0, 10);
    this.recentDocs.set(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }

  addUserMessage(text: string): void {
    const msg: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      text,
      timestamp: new Date()
    };
    this.messages.update(msgs => [...msgs, msg]);
  }

  addAiMessage(answer: string, sourcePages: number[]): void {
    const msg: Message = {
      id: crypto.randomUUID(),
      role: 'ai',
      text: answer,
      sourcePages,
      timestamp: new Date()
    };
    this.messages.update(msgs => [...msgs, msg]);
  }

  setLoading(val: boolean): void {
    this.isLoading.set(val);
  }

  clearMessages(): void {
    this.messages.set([]);
  }

  loadRecentDocs(): void {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const docs = JSON.parse(stored) as RecentDoc[];
        this.recentDocs.set(docs);
      }
    } catch {
      this.recentDocs.set([]);
    }
  }

  switchTab(tab: 'documents' | 'chat'): void {
    this.activeMobileTab.set(tab);
  }
}
