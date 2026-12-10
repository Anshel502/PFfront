import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthResponse, UserProfile } from '../models/store.models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiUrl}/auth`;

  currentUser = signal<UserProfile | null>(
    JSON.parse(localStorage.getItem('tbr_user') || 'null'),
  );

  login(email: string, password: string) {
    return this.http
      .post<AuthResponse>(`${this.baseUrl}/login`, { email, password })
      .pipe(tap((res) => this.saveSession(res)));
  }

  register(name: string, email: string, password: string) {
    return this.http
      .post<AuthResponse>(`${this.baseUrl}/register`, { name, email, password })
      .pipe(tap((res) => this.saveSession(res)));
  }

  logout() {
    localStorage.removeItem('tbr_token');
    localStorage.removeItem('tbr_user');
    this.currentUser.set(null);
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('tbr_token');
  }

  private saveSession(res: any) {
    const token = res.token ?? res.accessToken ?? res.access_token;
    if (token) {
      localStorage.setItem('tbr_token', token);
    }
    if (res.user) {
      localStorage.setItem('tbr_user', JSON.stringify(res.user));
      this.currentUser.set(res.user);
    }
  }

}
