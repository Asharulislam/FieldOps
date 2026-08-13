import { Stack } from 'expo-router';
import { SQLiteProvider } from 'expo-sqlite';

import { migrateDatabase } from '../db/migrate';

export default function RootLayout() {
  return (
    <SQLiteProvider
      databaseName="fieldops.db"
      onInit={migrateDatabase}
    >
      <Stack>
        <Stack.Screen
          name="index"
          options={{
            title: 'FieldOps',
          }}
        />
      </Stack>
    </SQLiteProvider>
  );
}