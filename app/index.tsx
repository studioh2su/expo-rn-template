import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.heading}>Home</Text>
        <Text style={styles.sub}>expo-rn-template에 오신 것을 환영합니다.</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F7F7FB' },
  container: { flex: 1, paddingHorizontal: 20, paddingTop: 24 },
  heading: { fontSize: 28, fontWeight: '800', color: '#1a1a2e' },
  sub: { fontSize: 14, color: '#888', marginTop: 6 },
});
