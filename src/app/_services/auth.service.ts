import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap, switchMap } from 'rxjs';
import { User, LoginResponse } from '../_models/user';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private userSubject = new BehaviorSubject<User | null>(null);
  user$: Observable<User | null> = this.userSubject.asObservable();
  private isLoadedSubject = new BehaviorSubject<boolean>(false);
  isLoaded$ = this.isLoadedSubject.asObservable();

  private readonly API_URL = 'http://localhost:4000/auth';

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object,
  ) {
    this.loadUserProfileOnStartup();
  }

  register(userData: any): Observable<User> {
    return this.http.post<User>(`${this.API_URL}/register`, userData);
  }

  login(credentials: any): Observable<User> {
    return this.http.post<LoginResponse>(`${this.API_URL}/login`, credentials).pipe(
      tap((response) => {
        if (isPlatformBrowser(this.platformId)) {
          localStorage.setItem('access_token', response.access_token);
        }
      }),
      switchMap(() => this.http.get<User>(`${this.API_URL}/me`)),
      tap((user) => {
        this.userSubject.next(user);
      }),
    );
  }

  logout(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('access_token');
    }
    this.userSubject.next(null);
  }

  private loadUserProfileOnStartup(): void {
    if (!isPlatformBrowser(this.platformId)) {
      this.isLoadedSubject.next(true);
      return;
    }

    const token = localStorage.getItem('access_token');

    if (token) {
      this.http.get<User>(`${this.API_URL}/me`).subscribe({
        next: (user) => {
          this.userSubject.next(user);
          this.isLoadedSubject.next(true);
        },
        error: () => {
          this.logout();
          this.isLoadedSubject.next(true);
        },
      });
    } else {
      this.isLoadedSubject.next(true);
    }
  }
  get currentUser(): User | null {
    return this.userSubject.value;
  }
  get isAuthenticated(): boolean {
    return !!this.userSubject.value;
  }
}
