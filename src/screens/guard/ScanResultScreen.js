import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ActionButton from '../../components/ActionButton';

const ScanResultScreen = ({ route, navigation }) => {
  const code = route?.params?.code || 'UNKNOWN';
  const isSuccess = route?.params?.success ?? true;

  return (
    <SafeAreaView style={[styles.container, isSuccess ? styles.bgSuccess : styles.bgFail]}>
      <View style={styles.content}>
        
        <View style={styles.iconContainer}>
          <Ionicons 
            name={isSuccess ? "checkmark-circle" : "close-circle"} 
            size={120} 
            color="#FFFFFF" 
          />
        </View>

        <Text style={styles.statusTitle}>
          {isSuccess ? 'ACCESS GRANTED' : 'ACCESS DENIED'}
        </Text>
        
        <Text style={styles.codeText}>{code}</Text>

        <View style={styles.detailsBox}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>VISITOR</Text>
            <Text style={styles.detailValue}>{isSuccess ? 'Jane Doe' : 'Unknown Entity'}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>TIME</Text>
            <Text style={styles.detailValue}>{new Date().toLocaleTimeString('en-US', { hour12: false }).substring(0, 5)}</Text>
          </View>
          {!isSuccess && (
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>REASON</Text>
              <Text style={styles.detailValue}>INVALID QR SIGNATURE</Text>
            </View>
          )}
        </View>

      </View>

      <View style={styles.actionContainer}>
        <ActionButton 
          label="SCAN NEXT" 
          icon="scan" 
          primary 
          onPress={() => navigation.replace('Scanner')} 
        />
        <TouchableOpacity style={styles.cancelButton} onPress={() => navigation.navigate('GuardDashboard')}>
          <Text style={styles.cancelText}>RETURN TO DASHBOARD</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  bgSuccess: {
    backgroundColor: '#0A150F', // Very dark green tint
  },
  bgFail: {
    backgroundColor: '#1A0A0A', // Very dark red tint
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: 20,
  },
  statusTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontFamily: 'Manrope_700Bold',
    letterSpacing: 4,
    marginBottom: 10,
    textAlign: 'center',
  },
  codeText: {
    color: '#919191',
    fontSize: 16,
    fontFamily: 'Inter_400Regular',
    letterSpacing: 2,
    marginBottom: 50,
  },
  detailsBox: {
    width: '100%',
    backgroundColor: 'rgba(0,0,0,0.4)',
    padding: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
  },
  detailLabel: {
    color: '#C6C6C6',
    fontSize: 10,
    fontFamily: 'Inter_400Regular',
    letterSpacing: 2,
  },
  detailValue: {
    color: '#FFFFFF',
    fontSize: 12,
    fontFamily: 'Manrope_700Bold',
    textAlign: 'right',
  },
  actionContainer: {
    padding: 20,
    paddingBottom: 40,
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

export default ScanResultScreen;
