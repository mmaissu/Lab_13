import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';

export default function NotificationScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Notifications</Text>
      <View style={styles.card}>
        <Text style={styles.cardText}>🔔 У вас 3 новых уведомления</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  card: { 
    backgroundColor: '#F0F8FF', 
    padding: 20, 
    borderRadius: 12, 
    borderLeftWidth: 5, 
    borderLeftColor: '#007AFF' 
  },
  cardText: { fontSize: 16, color: '#333' }
});