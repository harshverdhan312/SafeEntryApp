import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ActionButton from '../../components/ActionButton';
// In a real app we would use react-native-svg or expo-barcode-generator
// but we'll use a placeholder box based on the design prompt

const GenerateQRScreen = ({ navigation }) => {
  const [isGenerated, setIsGenerated] = useState(false);
  const [qrData, setQrData] = useState(null);

  const handleGenerate = () => {
    // Simulate API call for QR generation
    setTimeout(() => {
      setQrData({
        code: 'AB12-CD34',
        expiry: 'Expires in 2 hours'
      });
      setIsGenerated(true);
    }, 500);
  };

  if (!isGenerated) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centerContent}>
          <Text style={styles.instruction}>
            Request a new temporary access pass for the main gate.
          </Text>
        </View>
        <View style={styles.bottomAction}>
          <ActionButton 
            label="GENERATE QR" 
            icon="qr-code" 
            primary 
            onPress={handleGenerate} 
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.qrContainer}>
        {/* Placeholder for actual QR code */}
        <View style={styles.qrPlaceholder}>
          <Ionicons name="qr-code" size={150} color="#FFFFFF" />
        </View>
        
        <Text style={styles.fallbackCode}>{qrData.code}</Text>
        <Text style={styles.expiryText}>{qrData.expiry}</Text>
      </View>
      
      <View style={styles.bottomAction}>
        <ActionButton 
          label="VIEW DETAILS" 
          icon="information-circle-outline" 
          primary 
          onPress={() => navigation.replace('QRDetail', { code: qrData.code })} 
        />
        <TouchableOpacity style={styles.cancelButton} onPress={() => setIsGenerated(false)}>
          <Text style={styles.cancelText}>GENERATE ANOTHER</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    padding: 20,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  instruction: {
    color: '#C6C6C6',
    fontSize: 16,
    fontFamily: 'Inter_400Regular',
    textAlign: 'center',
    paddingHorizontal: 20,
    lineHeight: 24,
  },
  bottomAction: {
    paddingBottom: 20,
  },
  qrContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qrPlaceholder: {
    width: 250,
    height: 250,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    marginBottom: 40,
    backgroundColor: '#131313', // Inverting it to look more like the monolith 
    borderWidth: 1,
    borderColor: '#474747',
  },
  fallbackCode: {
    color: '#FFFFFF',
    fontSize: 32,
    fontFamily: 'Manrope_700Bold',
    letterSpacing: 6,
    marginBottom: 10,
  },
  expiryText: {
    color: '#919191',
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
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

export default GenerateQRScreen;
