export type JobStatus =
  | 'assigned'
  | 'travelling'
  | 'arrived'
  | 'in_progress'
  | 'completed';

export interface Job {
  id: string;
  title: string;
  customerName: string;
  address: string;
  status: JobStatus;
  scheduledAt: string;
  updatedAt: string;
}