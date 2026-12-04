export interface Message {
  id: string;
  role: 'user' | 'ai';
  text: string;
  sourcePages?: number[];
  /** For AI messages: the question this message answers (used by Regenerate). */
  question?: string;
  isError?: boolean;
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

/** The citation currently open in the source panel. */
export interface SourceSelection {
  messageId: string;
  pages: number[];
  page: number;
}

export class ApiError extends Error {
  constructor(message: string, public status: number) {
    super(message);
  }
}
