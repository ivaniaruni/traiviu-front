import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, from } from 'rxjs';
import { map } from 'rxjs/operators';
import { Capacitor, CapacitorHttp } from '@capacitor/core';
import { AuthService } from '../auth/auth.service';

export interface TraiviuList {
  id: string;
  name: string;
  type: string;
  createdAt: string;
  updatedAt: string;
}

export interface DeleteListResponse {
  message: string;
}

@Injectable({
  providedIn: 'root',
})
export class ListsService {
  private apiUrl = 'https://alvarosf.iesmontenaranco.com:8000/api';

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

  getMyLists(): Observable<TraiviuList[]> {
    if (this.isNativePlatform()) {
      return from(
        CapacitorHttp.get({
          url: `${this.apiUrl}/lists/me`,
          headers: this.authHeaders(),
        })
      ).pipe(map((response) => response.data as TraiviuList[]));
    }

    return this.http.get<TraiviuList[]>(`${this.apiUrl}/lists/me`);
  }

  createList(name: string, type: string = 'CUSTOM'): Observable<TraiviuList> {
    const body = { name, type };

    if (this.isNativePlatform()) {
      return from(
        CapacitorHttp.post({
          url: `${this.apiUrl}/lists`,
          headers: this.authHeaders(),
          data: body,
        })
      ).pipe(map((response) => response.data as TraiviuList));
    }

    return this.http.post<TraiviuList>(`${this.apiUrl}/lists`, body);
  }

  deleteList(listId: string): Observable<DeleteListResponse> {
    if (this.isNativePlatform()) {
      return from(
        CapacitorHttp.delete({
          url: `${this.apiUrl}/lists/${listId}`,
          headers: this.authHeaders(),
        })
      ).pipe(map((response) => response.data as DeleteListResponse));
    }

    return this.http.delete<DeleteListResponse>(`${this.apiUrl}/lists/${listId}`);
  }

  updateListName(listId: string, newName: string): Observable<TraiviuList> {
    const body = { name: newName };

    if (this.isNativePlatform()) {
      return from(
        CapacitorHttp.put({
          url: `${this.apiUrl}/lists/${listId}`,
          headers: this.authHeaders(),
          data: body,
        })
      ).pipe(map((response) => response.data as TraiviuList));
    }

    return this.http.put<TraiviuList>(`${this.apiUrl}/lists/${listId}`, body);
  }
}
