/**
 * CounterDisplay Component (TODO #4)
 */


import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../styles/colors';

export default function CounterDisplay({ count, color }) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Count</Text>
      <Text style={[styles.count, { color: color || colors.primary }]}>{count}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginVertical: 20,
  },
  label: {
    fontSize: 16,
    color: colors.gray,
    marginBottom: 8,
  },
  count: {
    fontSize: 64,
    fontWeight: 'bold',
    color: colors.primary,
  },
});

