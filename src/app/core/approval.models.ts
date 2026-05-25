export type UserRole = 'Admin' | 'Manager' | 'Employee';

export type RequestStatus = 'Pending' | 'In Review' | 'Approved' | 'Rejected' | 'Draft';

export type RequestPriority = 'Low' | 'Medium' | 'High' | 'Critical';

export type ApprovalComment = {
  author: string;
  createdOn: string;
  message: string;
};

export type ApprovalRequest = {
  id: string;
  title: string;
  requester: string;
  department: string;
  amount: number;
  category: string;
  priority: RequestPriority;
  status: RequestStatus;
  approver: string;
  submittedOn: string;
  dueDate: string;
  description: string;
  currentStep: string;
  comments: ApprovalComment[];
};

export type NewApprovalRequest = {
  title: string;
  requester: string;
  department: string;
  amount: number;
  category: string;
  priority: RequestPriority;
  approver: string;
  dueDate: string;
  description: string;
};

export type SessionUser = {
  name: string;
  email: string;
  role: UserRole;
  initials: string;
};
