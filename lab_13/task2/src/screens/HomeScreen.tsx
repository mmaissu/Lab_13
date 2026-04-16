import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function HomeScreen() {
  return <View style={styles.c}><Text style={styles.t}>🏠 Home Feed</Text></View>;
}
const styles = StyleSheet.create({
  c: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  t: { fontSize: 20, fontWeight: 'bold' }
});