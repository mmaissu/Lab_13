import React from 'react';
import { View, Text, StyleSheet, TextInput, SafeAreaView } from 'react-native';

export default function SearchScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Search</Text>
        <TextInput 
          style={styles.input} 
          placeholder="Search for users or posts..." 
          placeholderTextColor="#999"
        />
        <View style={styles.placeholderBox}>
          <Text style={styles.placeholderText}>Start typing to see results</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  input: { 
    height: 50, 
    backgroundColor: '#f0f0f0', 
    borderRadius: 10, 
    paddingHorizontal: 15, 
    fontSize: 16 
  },
  placeholderBox: { marginTop: 100, alignItems: 'center' },
  placeholderText: { color: '#999', fontSize: 16 }
});