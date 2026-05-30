import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, from } from 'rxjs';
import { map } from 'rxjs/operators';
import { Capacitor, CapacitorHttp } from '@capacitor/core';
import { AuthService } from '../core/auth/auth.service';

@Injectable({
  providedIn: 'root'
})
export class ListItemService {
  private apiUrl = 'https://alvarosf.iesmontenaranco.com:8000/api/list-items';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  private isNativePlatform(): boolean {
    return Capacitor.isNativePlatform();
  }

  private authHeaders(): Record<string, string> {
    return {
      Authorization: `Bearer ${this.authService.getToken() ?? ''}`,
      'Content-Type': 'application/json',
    };
  }

  addMovieToList(movieData: any): Observable<any> {
    if (this.isNativePlatform()) {
      return from(
        CapacitorHttp.post({
          url: this.apiUrl,
          headers: this.authHeaders(),
          data: movieData,
        })
      ).pipe(map((response) => response.data));
    }

    return this.http.post(this.apiUrl, movieData);
  }

  getMoviesFromList(listId: string): Observable<any[]> {
    if (this.isNativePlatform()) {
      return from(
        CapacitorHttp.get({
          url: `${this.apiUrl}/list/${listId}`,
          headers: this.authHeaders(),
        })
      ).pipe(map((response) => response.data as any[]));
    }

    return this.http.get<any[]>(`${this.apiUrl}/list/${listId}`);
  }

  removeMovieFromList(itemId: string): Observable<any> {
    if (this.isNativePlatform()) {
      return from(
        CapacitorHttp.delete({
          url: `${this.apiUrl}/${itemId}`,
          headers: this.authHeaders(),
        })
      ).pipe(map((response) => response.data));
    }

    return this.http.delete(`${this.apiUrl}/${itemId}`);
  }
}
