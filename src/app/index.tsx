import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { useSQLiteContext } from 'expo-sqlite';

import {
  getJobs,
  updateJobStatus,
} from '../repository/jobRepository';

import type { Job } from '../types/jobs';

export default function JobsScreen() {
  const db = useSQLiteContext();

  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  const loadJobs = useCallback(async () => {
    const result = await getJobs(db);

    setJobs(result);
    setLoading(false);
  }, [db]);

  useEffect(() => {
    loadJobs();
  }, [loadJobs]);

  async function handleStartJob(jobId: string) {
    await updateJobStatus(
      db,
      jobId,
      'in_progress'
    );

    await loadJobs();
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        Today's Jobs
      </Text>

      <FlatList
        data={jobs}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>
              {item.title}
            </Text>

            <Text style={styles.customer}>
              {item.customerName}
            </Text>

            <Text style={styles.address}>
              {item.address}
            </Text>

            <Text style={styles.status}>
              {item.status.toUpperCase()}
            </Text>

            {item.status === 'assigned' && (
              <Pressable
                style={styles.button}
                onPress={() =>
                  handleStartJob(item.id)
                }
              >
                <Text style={styles.buttonText}>
                  Start Job
                </Text>
              </Pressable>
            )}
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },

  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  heading: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 16,
  },

  list: {
    gap: 12,
  },

  card: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#ffffff',

    shadowOpacity: 0.1,
    shadowRadius: 5,

    elevation: 2,
  },

  title: {
    fontSize: 18,
    fontWeight: '700',
  },

  customer: {
    fontSize: 16,
    marginTop: 6,
  },

  address: {
    marginTop: 4,
    opacity: 0.7,
  },

  status: {
    marginTop: 12,
    fontWeight: '700',
  },

  button: {
    marginTop: 14,
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#111827',
  },

  buttonText: {
    color: '#ffffff',
    textAlign: 'center',
    fontWeight: '600',
  },
});