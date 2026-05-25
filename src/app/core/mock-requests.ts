import { ApprovalRequest, SessionUser } from './approval.models';

export const MOCK_USERS: SessionUser[] = [
  {
    name: 'Aarthi Raman',
    email: 'aarthi.raman@workflow.local',
    role: 'Admin',
    initials: 'AR'
  },
  {
    name: 'Vikram S',
    email: 'vikram.s@workflow.local',
    role: 'Manager',
    initials: 'VS'
  },
  {
    name: 'Nila Devi',
    email: 'nila.devi@workflow.local',
    role: 'Employee',
    initials: 'ND'
  }
];

export const MOCK_REQUESTS: ApprovalRequest[] = [
  {
    id: 'REQ-1042',
    title: 'Cloud Hosting Budget Increase',
    requester: 'Rakesh Kumar',
    department: 'Engineering',
    amount: 145000,
    category: 'Infrastructure',
    priority: 'High',
    status: 'Pending',
    approver: 'Vikram S',
    submittedOn: '2026-05-18',
    dueDate: '2026-05-27',
    description: 'Increase quarterly cloud budget to support traffic growth for the new partner portal.',
    currentStep: 'Finance review pending',
    comments: [
      {
        author: 'Rakesh Kumar',
        createdOn: '2026-05-18',
        message: 'Usage has increased after the mobile campaign launch.'
      }
    ]
  },
  {
    id: 'REQ-1039',
    title: 'UX Research Vendor Renewal',
    requester: 'Priya Menon',
    department: 'Design',
    amount: 68000,
    category: 'Vendor',
    priority: 'Medium',
    status: 'In Review',
    approver: 'Aarthi Raman',
    submittedOn: '2026-05-16',
    dueDate: '2026-05-25',
    description: 'Renew external research support for usability interviews and market testing.',
    currentStep: 'Leadership approval in progress',
    comments: [
      {
        author: 'Vikram S',
        createdOn: '2026-05-17',
        message: 'Need confirmation on final vendor scope before approval.'
      }
    ]
  },
  {
    id: 'REQ-1035',
    title: 'Laptop Procurement for New Joiners',
    requester: 'Harish N',
    department: 'IT Operations',
    amount: 210000,
    category: 'Hardware',
    priority: 'Critical',
    status: 'Approved',
    approver: 'Aarthi Raman',
    submittedOn: '2026-05-10',
    dueDate: '2026-05-20',
    description: 'Purchase 12 development laptops for the upcoming engineering onboarding batch.',
    currentStep: 'Purchase order released',
    comments: [
      {
        author: 'Aarthi Raman',
        createdOn: '2026-05-12',
        message: 'Approved with immediate procurement due to onboarding timeline.'
      }
    ]
  },
  {
    id: 'REQ-1032',
    title: 'Client Workshop Travel',
    requester: 'Sanjana Iyer',
    department: 'Customer Success',
    amount: 47000,
    category: 'Travel',
    priority: 'Low',
    status: 'Rejected',
    approver: 'Vikram S',
    submittedOn: '2026-05-08',
    dueDate: '2026-05-14',
    description: 'Travel budget for onsite workshop requested before revised virtual delivery plan.',
    currentStep: 'Closed after budget review',
    comments: [
      {
        author: 'Vikram S',
        createdOn: '2026-05-09',
        message: 'Please resubmit after confirming whether the workshop can remain remote.'
      }
    ]
  },
  {
    id: 'REQ-1028',
    title: 'PrimeNG Upgrade Support',
    requester: 'Bharath Kumar',
    department: 'Frontend',
    amount: 32000,
    category: 'Engineering Support',
    priority: 'Medium',
    status: 'Pending',
    approver: 'Vikram S',
    submittedOn: '2026-05-19',
    dueDate: '2026-05-29',
    description: 'Temporary support request for Angular and PrimeNG migration QA coverage.',
    currentStep: 'Manager review pending',
    comments: [
      {
        author: 'Bharath Kumar',
        createdOn: '2026-05-19',
        message: 'This will reduce migration risk before release freeze.'
      }
    ]
  },
  {
    id: 'REQ-1024',
    title: 'Accessibility Audit Sprint',
    requester: 'Megha Das',
    department: 'Product',
    amount: 55000,
    category: 'Compliance',
    priority: 'High',
    status: 'Draft',
    approver: 'Aarthi Raman',
    submittedOn: '2026-05-21',
    dueDate: '2026-05-31',
    description: 'Prepare a short accessibility audit sprint before the enterprise pilot rollout.',
    currentStep: 'Draft awaiting submission',
    comments: [
      {
        author: 'Megha Das',
        createdOn: '2026-05-21',
        message: 'Need cost validation from QA vendor before sending to finance.'
      }
    ]
  }
];
