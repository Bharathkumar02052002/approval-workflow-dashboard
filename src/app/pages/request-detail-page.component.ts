import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { map } from 'rxjs/operators';
import { ApprovalRequestsStore } from '../core/approval-requests.store';

@Component({
  selector: 'app-request-detail-page',
  imports: [CommonModule, RouterLink, CurrencyPipe, DatePipe],
  templateUrl: './request-detail-page.component.html',
  styleUrl: './request-detail-page.component.scss'
})
export class RequestDetailPageComponent {
  private readonly route = inject(ActivatedRoute);
  protected readonly store = inject(ApprovalRequestsStore);

  private readonly requestId = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('id') ?? '')),
    { initialValue: '' }
  );

  protected readonly request = computed(() => this.store.getRequestById(this.requestId()));

  protected approve(): void {
    const item = this.request();
    if (!item) {
      return;
    }

    this.store.updateStatus(item.id, 'Approved', 'Approved by reviewer from the detail screen.');
  }

  protected reject(): void {
    const item = this.request();
    if (!item) {
      return;
    }

    this.store.updateStatus(item.id, 'Rejected', 'Rejected after budget and scope review.');
  }

  protected markInReview(): void {
    const item = this.request();
    if (!item) {
      return;
    }

    this.store.updateStatus(item.id, 'In Review', 'Moved into leadership review for final validation.');
  }
}
