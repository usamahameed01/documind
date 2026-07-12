import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { UploadResponse, AskResponse } from '../models/chat.models';

@Injectable({ providedIn: 'root' })
export class PdfQaService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  uploadPdf(file: File): Observable<UploadResponse> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<UploadResponse>(`${this.apiUrl}/upload`, formData).pipe(
      catchError(this.handleError)
    );
  }

  askQuestion(sessionId: string, question: string): Observable<AskResponse> {
    const formData = new FormData();
    formData.append('session_id', sessionId);
    formData.append('question', question);
    return this.http.post<AskResponse>(`${this.apiUrl}/ask`, formData).pipe(
      catchError(this.handleError)
    );
  }

  pingHealth(): Observable<any> {
    return this.http.get(`${this.apiUrl}/health`).pipe(
      catchError(() => of(null)) // silently ignore errors, this is just a wake-up call
    );
  }

  private handleError(err: HttpErrorResponse) {
    let message = 'Something went wrong. Please try again.';

    if (err.status === 429) {
      message = "You've reached today's demo limit. This is a public demo running on a free API quota — please try again tomorrow.";
    } else if (err.status === 413) {
      message = err.error?.detail || 'File is too large or has too many pages for this demo.';
    } else if (err.status === 0) {
      message = 'Cannot reach the server. Please check your connection or try again later.';
    } else if (err.error?.detail) {
      message = err.error.detail;
    }

    return throwError(() => new Error(message));
  }
}
