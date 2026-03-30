import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const ActionButton = ({ label, icon, onPress, primary = false }) => (
  <TouchableOpacity 
    style={[styles.button, primary ? styles.primaryButton : styles.secondaryButton]} 
    onPress={onPress}
  >
    <View style={styles.content}>
      <Ionicons name={icon} size={20} color={primary ? '#000000' : '#FFFFFF'} style={styles.icon} />
      <Text style={[styles.text, primary ? styles.primaryText : styles.secondaryText]}>
        {label}
      </Text>
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  button: {
    width: '100%',
    padding: 18,
    borderRadius: 4,
    marginBottom: 12,
  },
  primaryButton: {
    backgroundColor: '#FFFFFF',
  },
  secondaryButton: {
    backgroundColor: '#1F1F1F', // surface_container
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    marginRight: 10,
  },
  text: {
    fontSize: 14,
    fontFamily: 'Manrope_700Bold',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  primaryText: {
    color: '#000000',
  },
  secondaryText: {
    color: '#FFFFFF',
  },
});

export default ActionButton;
