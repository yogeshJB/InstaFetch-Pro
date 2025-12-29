import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Story {
  id: string;
  type: 'video' | 'image';
  url: string;
  takenAt: number;
  thumbnail: string;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  // Use environment variable in production; hardcoded for quick setup
  private apiUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) { }

  getStories(username: string): Observable<Story[]> {
    return this.http.get<Story[]>(`${this.apiUrl}/stories/${username}`);
  }

  downloadMedia(url: string, filename: string): void {
    const proxyUrl = `${this.apiUrl}/proxy?url=${encodeURIComponent(url)}`;

    this.http.get(proxyUrl, { responseType: 'blob' }).subscribe(blob => {
      const a = document.createElement('a');
      const objectUrl = URL.createObjectURL(blob);
      a.href = objectUrl;
      a.download = filename;
      a.click();
      URL.revokeObjectURL(objectUrl);
    }, error => {
      console.error('Download failed', error);
      alert('Download failed!');
    });
  }
}
