import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ActionButton from '../../components/ActionButton';

const QRDetailScreen = ({ route, navigation }) => {
  // Use passed code or default
  const code = route?.params?.code || 'AB12 - CD34';

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerContainer}>
        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>UNUSED</Text>
        </View>
      </View>

      <View style={styles.qrContainer}>
        {/* Placeholder for actual QR code */}
        <View style={styles.qrPlaceholder}>
          <Ionicons name="qr-code" size={180} color="#FFFFFF" />
        </View>
        
        <Text style={styles.fallbackCode}>{code}</Text>
        <Text style={styles.instruction}>Please present this code at the gate</Text>
      </View>
      
      <View style={styles.bottomAction}>
        <ActionButton 
          label="DOWNLOAD" 
          icon="download-outline" 
          primary 
          onPress={() => console.log('Download trigger')} 
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    padding: 20,
    justifyContent: 'space-between',
  },
  headerContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  statusBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#1F1F1F',
    borderRadius: 4,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontFamily: 'Manrope_700Bold',
    letterSpacing: 2,
  },
  qrContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qrPlaceholder: {
    width: 280,
    height: 280,
    backgroundColor: '#131313', 
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    marginBottom: 40,
    borderWidth: 1,
    borderColor: '#474747',
  },
  fallbackCode: {
    color: '#FFFFFF',
    fontSize: 28,
    fontFamily: 'Manrope_700Bold',
    letterSpacing: 6,
    marginBottom: 15,
  },
  instruction: {
    color: '#919191',
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
  },
  bottomAction: {
    paddingBottom: 20,
  },
});

export default QRDetailScreen;
