import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, from } from 'rxjs';
import { map } from 'rxjs/operators';
import { AuthService } from '../core/auth/auth.service';
import { Capacitor, CapacitorHttp } from '@capacitor/core';

export interface AdminUser {
  id: string;
  email: string;
  displayName: string;
  avatarUrl?: string | null;
  role: string;
  blocked: boolean;
  createdAt: string;
  lastLoginAt?: string | null;
}

export interface AdminClan {
  id: string;
  name: string;
  inviteCode: string;
  ownerId: string;
  createdAt: string;
  status: string;
  membersCount: number;
}

export interface AdminClanMember {
  userId: string;
  email: string;
  displayName: string;
  role: string;
  joinedAt: string;
}

export interface AdminUserUpdateRequest {
  email: string;
  displayName: string;
  role: string;
  blocked: boolean;
}

export interface AdminClanUpdateRequest {
  name: string;
  status: string;
}

@Injectable({
  providedIn: 'root',
})
export class AdminApiService {
  private readonly baseUrl = 'https://alvarosf.iesmontenaranco.com:8000/api/admin';

  constructor(private http: HttpClient, private authService: AuthService) {}

  private isNativePlatform(): boolean {
    return Capacitor.isNativePlatform();
  }

  private authHeaders(): Record<string, string> {
    return {
      Authorization: `Bearer ${this.authService.getToken() ?? ''}`,
      'Content-Type': 'application/json',
    };
  }

  private headers(): { headers: HttpHeaders } {
    return {
      headers: new HttpHeaders(this.authHeaders()),
    };
  }

  getUsers(): Observable<AdminUser[]> {
    if (this.isNativePlatform()) {
      return from(
        CapacitorHttp.get({
          url: `${this.baseUrl}/users`,
          headers: this.authHeaders(),
        })
      ).pipe(map((response) => response.data as AdminUser[]));
    }

    return this.http.get<AdminUser[]>(`${this.baseUrl}/users`, this.headers());
  }

  createUser(request: AdminUserUpdateRequest): Observable<AdminUser> {
    if (this.isNativePlatform()) {
      return from(
        CapacitorHttp.post({
          url: `${this.baseUrl}/users`,
          headers: this.authHeaders(),
          data: request,
        })
      ).pipe(map((response) => response.data as AdminUser));
    }

    return this.http.post<AdminUser>(
      `${this.baseUrl}/users`,
      request,
      this.headers()
    );
  }

  updateUser(id: string, request: AdminUserUpdateRequest): Observable<AdminUser> {
    if (this.isNativePlatform()) {
      return from(
        CapacitorHttp.put({
          url: `${this.baseUrl}/users/${id}`,
          headers: this.authHeaders(),
          data: request,
        })
      ).pipe(map((response) => response.data as AdminUser));
    }

    return this.http.put<AdminUser>(
      `${this.baseUrl}/users/${id}`,
      request,
      this.headers()
    );
  }

  deleteUser(id: string): Observable<void> {
    if (this.isNativePlatform()) {
      return from(
        CapacitorHttp.delete({
          url: `${this.baseUrl}/users/${id}`,
          headers: this.authHeaders(),
        })
      ).pipe(map(() => void 0));
    }

    return this.http.delete<void>(`${this.baseUrl}/users/${id}`, this.headers());
  }

  getClans(): Observable<AdminClan[]> {
    if (this.isNativePlatform()) {
      return from(
        CapacitorHttp.get({
          url: `${this.baseUrl}/clans`,
          headers: this.authHeaders(),
        })
      ).pipe(map((response) => response.data as AdminClan[]));
    }

    return this.http.get<AdminClan[]>(`${this.baseUrl}/clans`, this.headers());
  }

  updateClan(id: string, request: AdminClanUpdateRequest): Observable<AdminClan> {
    if (this.isNativePlatform()) {
      return from(
        CapacitorHttp.put({
          url: `${this.baseUrl}/clans/${id}`,
          headers: this.authHeaders(),
          data: request,
        })
      ).pipe(map((response) => response.data as AdminClan));
    }

    return this.http.put<AdminClan>(
      `${this.baseUrl}/clans/${id}`,
      request,
      this.headers()
    );
  }

  deleteClan(id: string): Observable<void> {
    if (this.isNativePlatform()) {
      return from(
        CapacitorHttp.delete({
          url: `${this.baseUrl}/clans/${id}`,
          headers: this.authHeaders(),
        })
      ).pipe(map(() => void 0));
    }

    return this.http.delete<void>(`${this.baseUrl}/clans/${id}`, this.headers());
  }

  getClanMembers(clanId: string): Observable<AdminClanMember[]> {
    if (this.isNativePlatform()) {
      return from(
        CapacitorHttp.get({
          url: `${this.baseUrl}/clans/${clanId}/members`,
          headers: this.authHeaders(),
        })
      ).pipe(map((response) => response.data as AdminClanMember[]));
    }

    return this.http.get<AdminClanMember[]>(
      `${this.baseUrl}/clans/${clanId}/members`,
      this.headers()
    );
  }

  removeClanMember(clanId: string, userId: string): Observable<void> {
    if (this.isNativePlatform()) {
      return from(
        CapacitorHttp.delete({
          url: `${this.baseUrl}/clans/${clanId}/members/${userId}`,
          headers: this.authHeaders(),
        })
      ).pipe(map(() => void 0));
    }

    return this.http.delete<void>(
      `${this.baseUrl}/clans/${clanId}/members/${userId}`,
      this.headers()
    );
  }
}
