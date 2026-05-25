import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApprovalRequestsStore } from '../core/approval-requests.store';
import { RequestStatus } from '../core/approval.models';

type StatusFilter = 'All' | RequestStatus;

@Component({
  selector: 'app-request-list-page',
  imports: [FormsModule, RouterLink, CurrencyPipe, DatePipe],
  templateUrl: './request-list-page.component.html',
  styleUrl: './request-list-page.component.scss'
})
export class RequestListPageComponent {
  protected readonly store = inject(ApprovalRequestsStore);
  protected readonly filters: StatusFilter[] = ['All', 'Pending', 'In Review', 'Approved', 'Rejected', 'Draft'];
  protected readonly activeFilter = signal<StatusFilter>('All');
  protected readonly searchTerm = signal('');

  protected readonly filteredRequests = computed(() => {
    const filter = this.activeFilter();
    const search = this.searchTerm().trim().toLowerCase();

    return this.store.requests().filter((item) => {
      const matchesFilter = filter === 'All' ? true : item.status === filter;
      const matchesSearch =
        search.length === 0
          ? true
          : [item.id, item.title, item.requester, item.department, item.approver]
              .join(' ')
              .toLowerCase()
              .includes(search);

      return matchesFilter && matchesSearch;
    });
  });
}
