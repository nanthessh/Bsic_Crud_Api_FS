import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  AuthResponseDto,
  CreateUserDto,
  LoginDto,
  ResetPasswordDto,
  SignUpDto,
  UserDto
} from '../models/api.models';

const AUTH_STORAGE_KEY = 'basic_crud_auth';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly baseUrl = `${environment.apiUrl}/auth`;

  private readonly _auth = signal<AuthResponseDto | null>(this.loadStoredAuth());

  readonly auth = this._auth.asReadonly();
  readonly isLoggedIn = computed(() => !!this._auth()?.token);
  readonly isAdmin = computed(() => this._auth()?.role?.toLowerCase() === 'admin');
  readonly userName = computed(() => this._auth()?.name ?? '');
  readonly userRole = computed(() => this._auth()?.role ?? '');

  getToken(): string | null {
    return this._auth()?.token ?? null;
  }

  signUpAdmin(dto: SignUpDto): Observable<AuthResponseDto> {
    return this.http.post<AuthResponseDto>(`${this.baseUrl}/signup`, dto).pipe(
      tap((res) => this.saveAuth(res))
    );
  }

  login(dto: LoginDto): Observable<AuthResponseDto> {
    return this.http.post<AuthResponseDto>(`${this.baseUrl}/login`, dto).pipe(
      tap((res) => this.saveAuth(res))
    );
  }

  logout(): void {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    this._auth.set(null);
    this.router.navigate(['/login']);
  }

  getAllUsers(): Observable<UserDto[]> {
    return this.http.get<UserDto[]>(`${this.baseUrl}/users`);
  }

  createUser(dto: CreateUserDto): Observable<string> {
    return this.http.post(`${this.baseUrl}/users`, dto, { responseType: 'text' });
  }

  resetPassword(dto: ResetPasswordDto): Observable<string> {
    return this.http.post(`${this.baseUrl}/reset-password`, dto, { responseType: 'text' });
  }

  private saveAuth(res: AuthResponseDto): void {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(res));
    this._auth.set(res);
  }

  private loadStoredAuth(): AuthResponseDto | null {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as AuthResponseDto;
    } catch {
      return null;
    }
  }
}
