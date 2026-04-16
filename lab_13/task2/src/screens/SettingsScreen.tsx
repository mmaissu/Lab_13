import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function SettingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>App Settings</Text>
      
      <TouchableOpacity style={styles.item}>
        <Text style={styles.itemText}>Profile Details</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.item}>
        <Text style={styles.itemText}>Privacy & Security</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.item, { borderBottomWidth: 0 }]}>
        <Text style={[styles.itemText, { color: 'red' }]}>Log Out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 30 },
  item: { 
    paddingVertical: 15, 
    borderBottomWidth: 1, 
    borderBottomColor: '#eee' 
  },
  itemText: { fontSize: 18, color: '#333' }
});