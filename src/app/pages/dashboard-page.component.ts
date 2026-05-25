import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApprovalRequestsStore } from '../core/approval-requests.store';
import { AuthService } from '../core/auth.service';

@Component({
  selector: 'app-dashboard-page',
  imports: [CommonModule, RouterLink, CurrencyPipe, DatePipe],
  templateUrl: './dashboard-page.component.html',
  styleUrl: './dashboard-page.component.scss'
})
export class DashboardPageComponent {
  protected readonly auth = inject(AuthService);
  protected readonly store = inject(ApprovalRequestsStore);

  protected readonly focusRequests = computed(() =>
    this.store
      .requests()
      .filter((item) => item.status === 'Pending' || item.status === 'In Review')
      .slice(0, 3)
  );
}
