export type SortDir = 'asc' | 'desc';

export type ApiResponse<T> = { ok: boolean; data?: T; error?: string };

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  role: string;
  plan: string;
  avatar: string;
  joinedAt: string;
}

export interface Project {
  id: string;
  name: string;
  clientName: string;
  currentStage: 'Discovery' | 'Design' | 'Development' | 'Review' | 'Live';
  status: 'Active' | 'Completed' | 'Paused' | 'Archived';
  createdAt: string;
  updatedAt: string;
  deadline?: string;
  budget?: number;
  description?: string;
}

export interface Deliverable {
  id: string;
  name: string;
  projectId: string;
  clientName: string;
  magicLink: string;
  fileUrl: string;
  status: 'Pending Review' | 'Approved' | 'Revisions Requested' | 'Rejected';
  uploadedAt: string;
  feedback?: string[];
}

export interface WeeklyReport {
  id: string;
  projectId: string;
  clientName: string;
  reportDate: string;
  summary: string;
  keyActivities: string[];
  nextSteps: string[];
  status: 'Draft' | 'Sent';
}

export interface Invoice {
  id: string;
  projectId: string;
  clientName: string;
  amount: number;
  dueDate: string;
  status: 'Pending' | 'Paid' | 'Overdue';
  magicLink: string;
  issuedAt: string;
}

export interface ActivityLog {
  id: string;
  projectId: string;
  timestamp: string;
  message: string;
  type: 'project' | 'deliverable' | 'invoice' | 'report' | 'message';
}

export interface ClientMessage {
  id: string;
  projectId: string;
  sender: 'agency' | 'client';
  timestamp: string;
  content: string;
  threadId?: string; // For grouping messages into threads
  read: boolean;
}

export type KanbanStage = 'Discovery' | 'Design' | 'Development' | 'Review' | 'Live';