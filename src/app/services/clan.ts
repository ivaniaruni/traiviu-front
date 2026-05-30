import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, from } from 'rxjs';
import { map } from 'rxjs/operators';
import { Capacitor, CapacitorHttp } from '@capacitor/core';
import { AuthService } from '../core/auth/auth.service';
import {
  Clan,
  ClanActivityItem,
  ClanMember,
  ClanMessage,
  CreateClanRequest,
  JoinClanRequest,
  UpdateClanNotificationsRequest,
} from '../models/clan.model';

export interface ClanRecommendationRequest {
  externalApiId: string;
  title: string;
  year: string;
  posterUrl: string | null;
  mediaType: 'movie' | 'tv';
}

@Injectable({
  providedIn: 'root',
})
export class ClansService {
  private readonly apiUrl = 'https://alvarosf.iesmontenaranco.com:8000/api/clans';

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

  getMyClans(): Observable<Clan[]> {
    if (this.isNativePlatform()) {
      return from(
        CapacitorHttp.get({
          url: `${this.apiUrl}/my`,
          headers: this.authHeaders(),
        })
      ).pipe(map((response) => response.data as Clan[]));
    }

    return this.http.get<Clan[]>(`${this.apiUrl}/my`);
  }

  searchClans(query: string): Observable<Clan[]> {
    if (this.isNativePlatform()) {
      return from(
        CapacitorHttp.get({
          url: `${this.apiUrl}/search`,
          headers: this.authHeaders(),
          params: { q: query },
        })
      ).pipe(map((response) => response.data as Clan[]));
    }

    return this.http.get<Clan[]>(`${this.apiUrl}/search`, {
      params: { q: query },
    });
  }

  createClan(body: CreateClanRequest): Observable<Clan> {
    if (this.isNativePlatform()) {
      return from(
        CapacitorHttp.post({
          url: this.apiUrl,
          headers: this.authHeaders(),
          data: body,
        })
      ).pipe(map((response) => response.data as Clan));
    }

    return this.http.post<Clan>(this.apiUrl, body);
  }

  joinClan(body: JoinClanRequest): Observable<Clan> {
    if (this.isNativePlatform()) {
      return from(
        CapacitorHttp.post({
          url: `${this.apiUrl}/join`,
          headers: this.authHeaders(),
          data: body,
        })
      ).pipe(map((response) => response.data as Clan));
    }

    return this.http.post<Clan>(`${this.apiUrl}/join`, body);
  }

  leaveClan(clanId: string): Observable<void> {
    if (this.isNativePlatform()) {
      return from(
        CapacitorHttp.post({
          url: `${this.apiUrl}/${clanId}/leave`,
          headers: this.authHeaders(),
          data: {},
        })
      ).pipe(map(() => void 0));
    }

    return this.http.post<void>(`${this.apiUrl}/${clanId}/leave`, {});
  }

  updateClanNotifications(
    clanId: string,
    body: UpdateClanNotificationsRequest
  ): Observable<Clan> {
    if (this.isNativePlatform()) {
      return from(
        CapacitorHttp.patch({
          url: `${this.apiUrl}/${clanId}/notifications`,
          headers: this.authHeaders(),
          data: body,
        })
      ).pipe(map((response) => response.data as Clan));
    }

    return this.http.patch<Clan>(
      `${this.apiUrl}/${clanId}/notifications`,
      body
    );
  }

  getClanMembers(clanId: string): Observable<ClanMember[]> {
    if (this.isNativePlatform()) {
      return from(
        CapacitorHttp.get({
          url: `${this.apiUrl}/${clanId}/members`,
          headers: this.authHeaders(),
        })
      ).pipe(map((response) => response.data as ClanMember[]));
    }

    return this.http.get<ClanMember[]>(`${this.apiUrl}/${clanId}/members`);
  }

  getClanMessages(clanId: string): Observable<ClanMessage[]> {
    if (this.isNativePlatform()) {
      return from(
        CapacitorHttp.get({
          url: `${this.apiUrl}/${clanId}/messages`,
          headers: this.authHeaders(),
        })
      ).pipe(map((response) => response.data as ClanMessage[]));
    }

    return this.http.get<ClanMessage[]>(`${this.apiUrl}/${clanId}/messages`);
  }

  sendMessage(clanId: string, content: string): Observable<ClanMessage> {
    if (this.isNativePlatform()) {
      return from(
        CapacitorHttp.post({
          url: `${this.apiUrl}/${clanId}/messages`,
          headers: this.authHeaders(),
          data: { content },
        })
      ).pipe(map((response) => response.data as ClanMessage));
    }

    return this.http.post<ClanMessage>(`${this.apiUrl}/${clanId}/messages`, {
      content,
    });
  }

  getClanById(clanId: string): Observable<Clan> {
    if (this.isNativePlatform()) {
      return from(
        CapacitorHttp.get({
          url: `${this.apiUrl}/${clanId}`,
          headers: this.authHeaders(),
        })
      ).pipe(map((response) => response.data as Clan));
    }

    return this.http.get<Clan>(`${this.apiUrl}/${clanId}`);
  }

  getClanFeed(clanId: string): Observable<ClanActivityItem[]> {
    if (this.isNativePlatform()) {
      return from(
        CapacitorHttp.get({
          url: `${this.apiUrl}/${clanId}/feed`,
          headers: this.authHeaders(),
        })
      ).pipe(map((response) => response.data as ClanActivityItem[]));
    }

    return this.http.get<ClanActivityItem[]>(`${this.apiUrl}/${clanId}/feed`);
  }

  recommendToClan(
    clanId: string,
    payload: ClanRecommendationRequest
  ): Observable<void> {
    if (this.isNativePlatform()) {
      return from(
        CapacitorHttp.post({
          url: `${this.apiUrl}/${clanId}/recommendations`,
          headers: this.authHeaders(),
          data: payload,
        })
      ).pipe(map(() => void 0));
    }

    return this.http.post<void>(
      `${this.apiUrl}/${clanId}/recommendations`,
      payload
    );
  }
}
