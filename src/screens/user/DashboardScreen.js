import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import ActionButton from '../../components/ActionButton';
import { useAuth } from '../../store/AuthContext';

const MOCK_RECENT_QRS = [
  { code: '#QR-8821-B', status: 'UNUSED', time: 'OCT 25, 14:30' },
  { code: '#QR-9104-X', status: 'USED', time: 'OCT 24, 12:15' },
  { code: '#QR-4452-Z', status: 'EXPIRED', time: 'OCT 23, 23:59' },
];

const DashboardScreen = ({ navigation }) => {
  const { logout } = useAuth();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.headerRow}>
          <View style={styles.header}>
            <Ionicons name="qr-code-outline" size={32} color="#FFFFFF" />
            <Text style={styles.title}>DASHBOARD</Text>
          </View>
          <TouchableOpacity onPress={logout} style={styles.logoutBtn}>
            <Ionicons name="log-out-outline" size={24} color="#919191" />
          </TouchableOpacity>
        </View>

        <View style={styles.actionSection}>
          <ActionButton 
            label="GENERATE QR PASS" 
            icon="add-circle-outline" 
            primary 
            onPress={() => navigation.navigate('GenerateQR')} 
          />
        </View>

        <View style={styles.recentSection}>
          <Text style={styles.sectionHeader}>RECENT QRs</Text>
          {MOCK_RECENT_QRS.map((qr, index) => (
            <View key={index} style={styles.qrItem}>
              <View>
                <Text style={styles.qrCodeText}>{qr.code}</Text>
                <Text style={styles.timeText}>{qr.time}</Text>
              </View>
              <View style={styles.statusBadge}>
                <Text style={[
                  styles.statusText,
                  qr.status === 'UNUSED' ? styles.statusUnused :
                  qr.status === 'USED' ? styles.statusUsed : styles.statusExpired
                ]}>
                  {qr.status}
                </Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.historyAction}>
          <ActionButton 
            label="VIEW FULL HISTORY" 
            icon="time-outline" 
            onPress={() => navigation.navigate('QRHistory')} 
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  content: {
    padding: 20,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
    marginTop: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoutBtn: {
    padding: 5,
  },
  title: {
    fontSize: 24,
    fontFamily: 'Manrope_700Bold',
    color: '#FFFFFF',
    letterSpacing: 4,
    marginLeft: 15,
  },
  actionSection: {
    marginBottom: 40,
  },
  recentSection: {
    marginBottom: 30,
  },
  sectionHeader: {
    color: '#C6C6C6',
    fontSize: 10,
    fontFamily: 'Inter_400Regular',
    letterSpacing: 3,
    textTransform: 'uppercase',
    marginBottom: 20,
    marginLeft: 2,
  },
  qrItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#0E0E0E',
    padding: 15,
    borderRadius: 4,
    marginBottom: 10,
  },
  qrCodeText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontFamily: 'Manrope_700Bold',
    letterSpacing: 1,
    marginBottom: 4,
  },
  timeText: {
    color: '#919191',
    fontSize: 10,
    fontFamily: 'Inter_400Regular',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: '#1F1F1F',
    borderRadius: 4,
  },
  statusText: {
    fontSize: 10,
    fontFamily: 'Manrope_700Bold',
    letterSpacing: 1,
  },
  statusUnused: {
    color: '#FFFFFF',
  },
  statusUsed: {
    color: '#919191',
  },
  statusExpired: {
    color: '#474747',
  },
  historyAction: {
    marginTop: 10,
  },
});

export default DashboardScreen;
