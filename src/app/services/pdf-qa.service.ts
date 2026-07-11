import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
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
      catchError(err => throwError(() => new Error(err.message || 'Upload failed')))
    );
  }

  askQuestion(sessionId: string, question: string): Observable<AskResponse> {
    const formData = new FormData();
    formData.append('session_id', sessionId);
    formData.append('question', question);
    return this.http.post<AskResponse>(`${this.apiUrl}/ask`, formData).pipe(
      catchError(err => throwError(() => new Error(err.message || 'Question failed')))
    );
  }
}
