import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';

export interface User {
  id: string;
  username: string;
  email: string;
}

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private currentUserSubject = new BehaviorSubject<User | null>(this.getUserFromStorage());
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private router: Router) {}

  get currentUser(): User | null {
    return this.currentUserSubject.value;
  }

  private getUserFromStorage(): User | null {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
  }

  private setUserInStorage(user: User | null): void {
    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
    } else {
      localStorage.removeItem('currentUser');
    }
  }

  register(userData: { username: string; email: string; password: string }): Observable<any> {
    // Mock registration - in real app, call API
    return new Observable(observer => {
      setTimeout(() => {
        const user: User = {
          id: Date.now().toString(),
          username: userData.username,
          email: userData.email
        };
        this.setUserInStorage(user);
        this.currentUserSubject.next(user);
        observer.next({ success: true });
        observer.complete();
      }, 1000);
    });
  }

  login(credentials: { email: string; password: string; rememberMe?: boolean }): Observable<any> {
    // Mock login - in real app, call API
    return new Observable(observer => {
      setTimeout(() => {
        // Mock validation
        if (credentials.email && credentials.password) {
          const user: User = {
            id: '1',
            username: 'Test User',
            email: credentials.email
          };
          this.setUserInStorage(user);
          this.currentUserSubject.next(user);
          observer.next({ success: true });
          observer.complete();
        } else {
          observer.error({ message: 'Invalid credentials' });
        }
      }, 1000);
    });
  }

  logout(): void {
    this.setUserInStorage(null);
    this.currentUserSubject.next(null);
    // Clear any other session data
    localStorage.clear();
    // Redirect to home
    this.router.navigate(['/']);
  }

  isAuthenticated(): boolean {
    return this.currentUser !== null;
  }
}
