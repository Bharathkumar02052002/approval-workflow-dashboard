import { computed, Injectable, signal } from '@angular/core';
import { ApprovalRequest, NewApprovalRequest, RequestStatus } from './approval.models';
import { MOCK_REQUESTS } from './mock-requests';

@Injectable({ providedIn: 'root' })
export class ApprovalRequestsStore {
  private readonly requestState = signal<ApprovalRequest[]>(MOCK_REQUESTS);

  readonly requests = this.requestState.asReadonly();
  readonly dashboardSummary = computed(() => {
    const items = this.requestState();

    return [
      {
        label: 'Pending',
        value: items.filter((item) => item.status === 'Pending').length,
        tone: 'amber'
      },
      {
        label: 'In Review',
        value: items.filter((item) => item.status === 'In Review').length,
        tone: 'blue'
      },
      {
        label: 'Approved',
        value: items.filter((item) => item.status === 'Approved').length,
        tone: 'green'
      },
      {
        label: 'Rejected',
        value: items.filter((item) => item.status === 'Rejected').length,
        tone: 'rose'
      }
    ];
  });
  readonly totalAmount = computed(() =>
    this.requestState()
      .filter((item) => item.status !== 'Rejected')
      .reduce((sum, item) => sum + item.amount, 0)
  );
  readonly recentRequests = computed(() =>
    [...this.requestState()]
      .sort((left, right) => right.submittedOn.localeCompare(left.submittedOn))
      .slice(0, 4)
  );

  getRequestById(id: string): ApprovalRequest | undefined {
    return this.requestState().find((item) => item.id === id);
  }

  createRequest(payload: NewApprovalRequest): ApprovalRequest {
    const nextNumber = this.requestState().length + 1043;
    const createdOn = this.getToday();
    const createdRequest: ApprovalRequest = {
      ...payload,
      id: `REQ-${nextNumber}`,
      submittedOn: createdOn,
      status: 'Pending',
      currentStep: 'Manager review pending',
      comments: [
        {
          author: payload.requester,
          createdOn,
          message: 'Request submitted and waiting for review.'
        }
      ]
    };

    this.requestState.update((items) => [createdRequest, ...items]);
    return createdRequest;
  }

  updateStatus(id: string, status: RequestStatus, note: string): void {
    const createdOn = this.getToday();

    this.requestState.update((items) =>
      items.map((item) =>
        item.id === id
          ? {
              ...item,
              status,
              currentStep: this.toCurrentStep(status),
              comments: [
                {
                  author: 'System',
                  createdOn,
                  message: note
                },
                ...item.comments
              ]
            }
          : item
      )
    );
  }

  private toCurrentStep(status: RequestStatus): string {
    switch (status) {
      case 'Approved':
        return 'Final approval completed';
      case 'Rejected':
        return 'Request closed after rejection';
      case 'In Review':
        return 'Leadership review in progress';
      case 'Draft':
        return 'Draft saved';
      default:
        return 'Manager review pending';
    }
  }

  private getToday(): string {
    return new Date().toISOString().slice(0, 10);
  }
}
