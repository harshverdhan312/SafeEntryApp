import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const MetricCard = ({ label, value }) => (
  <View style={styles.card}>
    <Text style={styles.value}>{value}</Text>
    <Text style={styles.label}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#0E0E0E', // surface_container_lowest as per DS
    padding: 20,
    borderRadius: 4,
    width: '48%',
    marginBottom: 15,
  },
  value: {
    color: '#FFFFFF',
    fontSize: 24,
    fontFamily: 'Manrope_700Bold',
    marginBottom: 5,
  },
  label: {
    color: '#C6C6C6', // on_surface_variant
    fontSize: 10,
    fontFamily: 'Inter_400Regular',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
});

export default MetricCard;
