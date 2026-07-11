export interface Message {
  id: string;
  role: 'user' | 'ai';
  text: string;
  sourcePages?: number[];
  timestamp: Date;
}

export interface UploadResponse {
  session_id: string;
  filename: string;
  chunks: number;
}

export interface AskResponse {
  answer: string;
  source_pages: number[];
}

export interface RecentDoc {
  sessionId: string;
  filename: string;
  chunks: number;
  uploadedAt: Date;
}
