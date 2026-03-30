import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, SafeAreaView, TouchableOpacity, Alert } from 'react-native';
import ActionButton from '../../components/ActionButton';

const ManualEntryScreen = ({ navigation }) => {
  const [code, setCode] = useState('');

  const handleVerify = () => {
    if (code.length < 4) {
      Alert.alert('Invalid Code', 'Please enter a valid access code.');
      return;
    }
    
    // Simulate verification
    const isSuccess = code.length > 5;
    navigation.replace('ScanResult', { 
      code: code.toUpperCase(), 
      success: isSuccess 
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.instructionText}>
          Enter the access code manually if the visitor's QR code cannot be scanned.
        </Text>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="ENTER CODE"
            placeholderTextColor="#474747"
            value={code}
            onChangeText={setCode}
            autoCapitalize="characters"
            autoCorrect={false}
          />
        </View>

        <View style={styles.actionContainer}>
          <ActionButton 
            label="VERIFY ACCESS" 
            icon="shield-checkmark" 
            primary 
            onPress={handleVerify} 
          />
          <TouchableOpacity style={styles.cancelButton} onPress={() => navigation.goBack()}>
            <Text style={styles.cancelText}>CANCEL</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  instructionText: {
    color: '#919191',
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    textAlign: 'center',
    marginBottom: 60,
    lineHeight: 22,
    paddingHorizontal: 20,
  },
  inputContainer: {
    marginBottom: 60,
    paddingHorizontal: 20,
  },
  input: {
    color: '#FFFFFF',
    fontSize: 24,
    fontFamily: 'Manrope_700Bold',
    borderBottomWidth: 1,
    borderBottomColor: '#FFFFFF', // High contrast 1px line as per DS
    paddingVertical: 15,
    textAlign: 'center',
    letterSpacing: 4,
  },
  actionContainer: {
    marginTop: 20,
  },
  cancelButton: {
    alignItems: 'center',
    paddingVertical: 15,
    marginTop: 10,
  },
  cancelText: {
    color: '#C6C6C6',
    fontSize: 10,
    fontFamily: 'Manrope_700Bold',
    letterSpacing: 2,
  },
});

export default ManualEntryScreen;
