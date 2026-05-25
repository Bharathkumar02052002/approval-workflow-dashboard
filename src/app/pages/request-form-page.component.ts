import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ApprovalRequestsStore } from '../core/approval-requests.store';
import { NewApprovalRequest, RequestPriority } from '../core/approval.models';

@Component({
  selector: 'app-request-form-page',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './request-form-page.component.html',
  styleUrl: './request-form-page.component.scss'
})
export class RequestFormPageComponent {
  private readonly formBuilder = inject(FormBuilder);
  private readonly store = inject(ApprovalRequestsStore);
  private readonly router = inject(Router);

  protected readonly form = this.formBuilder.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(6)]],
    requester: ['', Validators.required],
    department: ['', Validators.required],
    amount: [25000, [Validators.required, Validators.min(1000)]],
    category: ['', Validators.required],
    priority: this.formBuilder.control<RequestPriority>('Medium', {
      validators: Validators.required,
      nonNullable: true
    }),
    approver: ['', Validators.required],
    dueDate: ['', Validators.required],
    description: ['', [Validators.required, Validators.minLength(20)]]
  });

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const created = this.store.createRequest(this.form.getRawValue() as NewApprovalRequest);
    this.router.navigate(['/requests', created.id]);
  }
}
