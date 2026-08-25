import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import TaskCard from './TaskCard';

export default function OngoingTasksSection({ tasks }) {
  return (
    <View style={styles.container}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Ongoing Task</Text>
      </View>

      <View style={styles.tasksContainer}>
        {tasks.length > 0 ? (
          tasks.map((task) => <TaskCard key={task.id} title={task.title} />)
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No ongoing tasks found</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
  },
  sectionHeader: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000000',
  },
  tasksContainer: {
    marginTop: 4,
  },
  emptyContainer: {
    padding: 24,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: '#808080',
  },
});
