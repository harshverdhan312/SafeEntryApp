import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import ActionButton from '../../components/ActionButton';
import { useAuth } from '../../store/AuthContext';

const DashboardScreen = ({ navigation }) => {
  const { logout } = useAuth();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.headerRow}>
          <View style={styles.header}>
            <Ionicons name="scan-circle-outline" size={32} color="#FFFFFF" />
            <Text style={styles.title}>GUARD TERMINAL</Text>
          </View>
          <TouchableOpacity onPress={logout} style={styles.logoutBtn}>
            <Ionicons name="log-out-outline" size={24} color="#919191" />
          </TouchableOpacity>
        </View>

        <View style={styles.statusBox}>
          <Text style={styles.statusLabel}>CURRENT STATION</Text>
          <Text style={styles.statusValue}>MAIN ENTRANCE</Text>
          <View style={styles.statusActivity}>
            <View style={styles.activityDot} />
            <Text style={styles.activityText}>SYSTEM ONLINE</Text>
          </View>
        </View>

        <View style={styles.actionSection}>
          <Text style={styles.sectionHeader}>VERIFICATION</Text>
          <ActionButton 
            label="SCAN QR CODE" 
            icon="scan" 
            primary 
            onPress={() => navigation.navigate('Scanner')} 
          />
          <ActionButton 
            label="MANUAL ENTRY" 
            icon="keypad" 
            onPress={() => navigation.navigate('ManualEntry')} 
          />
        </View>

        <View style={styles.logSection}>
          <Text style={styles.sectionHeader}>RECENT SCANS</Text>
          <View style={styles.logItem}>
            <Text style={styles.logCode}>#QR-9104-X</Text>
            <Text style={styles.logTime}>14:32</Text>
          </View>
          <View style={styles.logItem}>
            <Text style={styles.logCode}>#QR-1102-M</Text>
            <Text style={styles.logTime}>09:15</Text>
          </View>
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
    fontSize: 20,
    fontFamily: 'Manrope_700Bold',
    color: '#FFFFFF',
    letterSpacing: 4,
    marginLeft: 15,
  },
  statusBox: {
    backgroundColor: '#0E0E0E',
    padding: 25,
    borderRadius: 4,
    marginBottom: 40,
  },
  statusLabel: {
    color: '#666666',
    fontSize: 10,
    fontFamily: 'Inter_400Regular',
    letterSpacing: 2,
    marginBottom: 8,
  },
  statusValue: {
    color: '#FFFFFF',
    fontSize: 18,
    fontFamily: 'Manrope_700Bold',
    letterSpacing: 2,
    marginBottom: 15,
  },
  statusActivity: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#1A1A1A',
  },
  activityDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FFFFFF',
    marginRight: 8,
  },
  activityText: {
    color: '#C6C6C6',
    fontSize: 9,
    fontFamily: 'Manrope_700Bold',
    letterSpacing: 2,
  },
  actionSection: {
    marginBottom: 40,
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
  logSection: {
    marginBottom: 20,
  },
  logItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#131313',
  },
  logCode: {
    color: '#C6C6C6',
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    letterSpacing: 1,
  },
  logTime: {
    color: '#666666',
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
  },
});

export default DashboardScreen;
