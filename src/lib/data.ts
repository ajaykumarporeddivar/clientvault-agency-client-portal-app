export const projects: Project[] = [
  {
    id: 'project-1',
    name: 'E-commerce Website',
    clientName: 'John Doe',
    currentStage: 'Design',
    status: 'Active',
    createdAt: '2022-01-01T00:00:00.000Z',
    updatedAt: '2022-01-01T00:00:00.000Z',
  },
  {
    id: 'project-2',
    name: 'Mobile App',
    clientName: 'Jane Doe',
    currentStage: 'Development',
    status: 'Active',
    createdAt: '2022-02-01T00:00:00.000Z',
    updatedAt: '2022-02-01T00:00:00.000Z',
  },
  {
    id: 'project-3',
    name: 'Web Application',
    clientName: 'Bob Smith',
    currentStage: 'Review',
    status: 'Active',
    createdAt: '2022-03-01T00:00:00.000Z',
    updatedAt: '2022-03-01T00:00:00.000Z',
  },
];

export const deliverables: Deliverable[] = [
  {
    id: 'deliverable-1',
    name: 'Wireframes',
    projectId: 'project-1',
    clientName: 'John Doe',
    magicLink: 'https://example.com/deliverable-1',
    fileUrl: 'https://example.com/file-1.pdf',
    status: 'Pending Review',
    feedback: null,
    uploadedAt: '2022-01-15T00:00:00.000Z',
    updatedAt: '2022-01-15T00:00:00.000Z',
  },
  {
    id: 'deliverable-2',
    name: 'Design Concepts',
    projectId: 'project-1',
    clientName: 'John Doe',
    magicLink: 'https://example.com/deliverable-2',
    fileUrl: 'https://example.com/file-2.pdf',
    status: 'Approved',
    feedback: 'Great work!',
    uploadedAt: '2022-02-01T00:00:00.000Z',
    updatedAt: '2022-02-01T00:00:00.000Z',
  },
  {
    id: 'deliverable-3',
    name: 'Prototype',
    projectId: 'project-2',
    clientName: 'Jane Doe',
    magicLink: 'https://example.com/deliverable-3',
    fileUrl: 'https://example.com/file-3.pdf',
    status: 'Revisions Requested',
    feedback: 'Need some changes',
    uploadedAt: '2022-03-01T00:00:00.000Z',
    updatedAt: '2022-03-01T00:00:00.000Z',
  },
];

export const reports: Report[] = [
  {
    id: 'report-1',
    title: 'Weekly Status Report',
    projectId: 'project-1',
    content: 'This is the first weekly status report',
    status: 'Draft',
    generatedAt: '2022-01-08T00:00:00.000Z',
    sentAt: null,
  },
  {
    id: 'report-2',
    title: 'Weekly Status Report',
    projectId: 'project-2',
    content: 'This is the second weekly status report',
    status: 'Sent',
    generatedAt: '2022-02-01T00:00:00.000Z',
    sentAt: '2022-02-01T00:00:00.000Z',
  },
  {
    id: 'report-3',
    title: 'Weekly Status Report',
    projectId: 'project-3',
    content: 'This is the third weekly status report',
    status: 'Scheduled',
    generatedAt: '2022-03-01T00:00:00.000Z',
    sentAt: null,
  },
];

export interface Project {
  id: string;
  name: string;
  clientName: string;
  currentStage: 'Discovery' | 'Design' | 'Development' | 'Review' | 'Live';
  status: 'Active' | 'Completed' | 'Paused' | 'Archived';
  createdAt: string;
  updatedAt: string;
}

export interface Deliverable {
  id: string;
  name: string;
  projectId: string;
  clientName: string;
  magicLink: string;
  fileUrl: string;
  status: 'Pending Review' | 'Approved' | 'Revisions Requested';
  feedback: string | null;
  uploadedAt: string;
  updatedAt: string;
}

export interface Report {
  id: string;
  title: string;
  projectId: string;
  content: string;
  status: 'Draft' | 'Sent' | 'Scheduled' | 'Failed';
  generatedAt: string;
  sentAt: string | null;
}

export const records = [
  { id: 'rec_001', name: 'Primary workflow intake', customer: 'Current workspace', status: 'queued', owner: 'Operations', value: 82000, priority: 'high', confidence: 96, cycleTime: '1.8d', nextStep: 'Prepare owner-ready output', notes: 'Generated contract fallback preserved deploy compatibility.', createdAt: '2026-05-01' },
  { id: 'rec_002', name: 'Risk review queue', customer: 'Current workspace', status: 'in_review', owner: 'Revenue', value: 64000, priority: 'medium', confidence: 88, cycleTime: '2.4d', nextStep: 'Resolve missing evidence', notes: 'Canonical record shape supports dashboard and feature screens.', createdAt: '2026-05-03' },
  { id: 'rec_003', name: 'Client-ready package', customer: 'Current workspace', status: 'approved', owner: 'Success', value: 41000, priority: 'medium', confidence: 91, cycleTime: '2.0d', nextStep: 'Export report', notes: 'Workflow output is ready for buyer review.', createdAt: '2026-05-04' },
]
