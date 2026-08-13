import type { SQLiteDatabase} from 'expo-sqlite';

export async function migrateDatabase(db: SQLiteDatabase) {
  await db.execAsync(`
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS jobs (
      id TEXT PRIMARY KEY NOT NULL,
      title TEXT NOT NULL,
      customer_name TEXT NOT NULL,
      address TEXT NOT NULL,
      status TEXT NOT NULL,
      scheduled_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
  `);

  const result = await db.getFirstAsync<{ count: number }>(
    'SELECT COUNT(*) as count FROM jobs'
  );

  if (result?.count === 0) {
    await seedJobs(db);
  }
}

async function seedJobs(db: SQLiteDatabase) {
  const now = new Date().toISOString();

  await db.runAsync(
    `
    INSERT INTO jobs
    (
      id,
      title,
      customer_name,
      address,
      status,
      scheduled_at,
      updated_at
    )
    VALUES (?, ?, ?, ?, ?, ?, ?)
    `,
    [
      'job_001',
      'Fix Air Conditioner',
      'Ali Khan',
      'Gulshan-e-Iqbal, Karachi',
      'assigned',
      '2026-08-14T10:30:00',
      now,
    ]
  );

  await db.runAsync(
    `
    INSERT INTO jobs
    (
      id,
      title,
      customer_name,
      address,
      status,
      scheduled_at,
      updated_at
    )
    VALUES (?, ?, ?, ?, ?, ?, ?)
    `,
    [
      'job_002',
      'Electrical Inspection',
      'ABC Corporation',
      'Shahrah-e-Faisal, Karachi',
      'in_progress',
      '2026-08-14T13:00:00',
      now,
    ]
  );

  await db.runAsync(
    `
    INSERT INTO jobs
    (
      id,
      title,
      customer_name,
      address,
      status,
      scheduled_at,
      updated_at
    )
    VALUES (?, ?, ?, ?, ?, ?, ?)
    `,
    [
      'job_003',
      'Repair Water Pump',
      'Ahmed Raza',
      'Scheme 33, Karachi',
      'assigned',
      '2026-08-14T15:30:00',
      now,
    ]
  );
}