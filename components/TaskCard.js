import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function TaskCard({ title }) {
  return (
    <View style={styles.taskCard}>
      <Text style={styles.taskTitle}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  taskCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    height: 128,
    paddingHorizontal: 20,
    justifyContent: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E8D9D0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000000',
  },
});
