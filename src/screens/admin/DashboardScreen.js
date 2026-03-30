import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MetricCard from '../../components/MetricCard';
import ActionButton from '../../components/ActionButton';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../store/AuthContext';

const DashboardScreen = ({ navigation }) => {
  const { logout } = useAuth();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.headerRow}>
          <View style={styles.header}>
            <Ionicons name="shield-checkmark" size={32} color="#FFFFFF" />
            <Text style={styles.title}>ADMIN PANEL</Text>
          </View>
          <TouchableOpacity onPress={logout} style={styles.logoutBtn}>
            <Ionicons name="log-out-outline" size={24} color="#919191" />
          </TouchableOpacity>
        </View>

        <View style={styles.metricsGrid}>
          <MetricCard label="Total Users" value="1,240" />
          <MetricCard label="Active Guards" value="48" />
          <MetricCard label="QR Issued" value="8,290" />
          <MetricCard label="Pending" value="12" />
        </View>

        <View style={styles.actionSection}>
          <Text style={styles.sectionHeader}>Management</Text>
          <ActionButton 
            label="Create New User" 
            icon="person-add" 
            primary 
            onPress={() => navigation.navigate('CreateUser')} 
          />
          <ActionButton 
            label="View All Users" 
            icon="people" 
            onPress={() => navigation.navigate('UsersList')} 
          />
          <ActionButton 
            label="Security Logs" 
            icon="list" 
            onPress={() => navigation.navigate('QRLogs')} 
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
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  actionSection: {
    marginTop: 10,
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
});

export default DashboardScreen;
