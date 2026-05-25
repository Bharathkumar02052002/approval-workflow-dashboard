import { computed, Injectable, signal } from '@angular/core';
import { SessionUser, UserRole } from './approval.models';
import { MOCK_USERS } from './mock-requests';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly activeUser = signal<SessionUser | null>(null);

  readonly currentUser = this.activeUser.asReadonly();
  readonly isLoggedIn = computed(() => this.activeUser() !== null);

  loginAs(role: UserRole): void {
    const user = MOCK_USERS.find((candidate) => candidate.role === role) ?? null;
    this.activeUser.set(user);
  }

  logout(): void {
    this.activeUser.set(null);
  }
}
