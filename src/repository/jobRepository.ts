import type { SQLiteDatabase } from 'expo-sqlite';
import type { Job, JobStatus } from '../types/jobs';

type JobRow = {
  id: string;
  title: string;
  customer_name: string;
  address: string;
  status: JobStatus;
  scheduled_at: string;
  updated_at: string;
};

export async function getJobs(
  db: SQLiteDatabase
): Promise<Job[]> {
  const rows = await db.getAllAsync<JobRow>(
    `
    SELECT *
    FROM jobs
    ORDER BY scheduled_at ASC
    `
  );

  return rows.map((row) => ({
    id: row.id,
    title: row.title,
    customerName: row.customer_name,
    address: row.address,
    status: row.status,
    scheduledAt: row.scheduled_at,
    updatedAt: row.updated_at,
  }));
}

export async function updateJobStatus(
  db: SQLiteDatabase,
  jobId: string,
  status: JobStatus
) {
  await db.runAsync(
    `
    UPDATE jobs
    SET
      status = ?,
      updated_at = ?
    WHERE id = ?
    `,
    [status, new Date().toISOString(), jobId]
  );
}