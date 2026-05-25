import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../core/auth.service';
import { SessionUser, UserRole } from '../core/approval.models';
import { MOCK_USERS } from '../core/mock-requests';

@Component({
  selector: 'app-login-page',
  imports: [],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.scss'
})
export class LoginPageComponent {
  protected readonly roles = MOCK_USERS;

  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected loginAs(role: UserRole): void {
    this.auth.loginAs(role);
    this.router.navigate(['/dashboard']);
  }

  protected summaryFor(user: SessionUser): string {
    switch (user.role) {
      case 'Admin':
        return 'Access to all requests, status updates, and approval actions.';
      case 'Manager':
        return 'Review team requests and move items through the approval flow.';
      default:
        return 'Create requests and track their approval status.';
    }
  }
}
