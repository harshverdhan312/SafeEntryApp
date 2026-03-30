import React from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView } from 'react-native';

const MOCK_LOGS = [
  { id: '1', gate: 'North Gate', guard: 'J. Holden', status: 'GRANTED', time: '14:32:01', date: 'OCT 25' },
  { id: '2', gate: 'South Gate', guard: 'A. Burton', status: 'DENIED', time: '14:15:22', date: 'OCT 25' },
  { id: '3', gate: 'Main Entrance', guard: 'System', status: 'EXPIRED', time: '12:00:00', date: 'OCT 25' },
  { id: '4', gate: 'North Gate', guard: 'J. Holden', status: 'GRANTED', time: '09:41:12', date: 'OCT 25' },
];

const QRLogsScreen = () => {
  const renderItem = ({ item }) => (
    <View style={styles.logCard}>
      <View style={styles.logHeader}>
        <Text style={styles.gateText}>{item.gate}</Text>
        <Text style={styles.timeText}>{item.date} • {item.time}</Text>
      </View>
      <View style={styles.logDetails}>
        <Text style={styles.guardText}>Guard: {item.guard}</Text>
        <View style={styles.statusBadge}>
          <Text style={[
            styles.statusText, 
            item.status === 'GRANTED' ? styles.statusGranted : 
            item.status === 'DENIED' ? styles.statusDenied : styles.statusExpired
          ]}>
            {item.status}
          </Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={MOCK_LOGS}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContainer}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  listContainer: {
    padding: 20,
  },
  logCard: {
    paddingVertical: 18,
  },
  logHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  gateText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'Manrope_700Bold',
    letterSpacing: 1,
  },
  timeText: {
    color: '#919191',
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
  },
  logDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  guardText: {
    color: '#C6C6C6',
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: '#0E0E0E',
    borderRadius: 4,
  },
  statusText: {
    fontSize: 10,
    fontFamily: 'Manrope_700Bold',
    letterSpacing: 1,
  },
  statusGranted: {
    color: '#FFFFFF', // using white as pure minimal, normally green but monlith protocol prefers white/black
  },
  statusDenied: {
    color: '#FFB4AB', // error color from DS
  },
  statusExpired: {
    color: '#919191', // outline
  },
  separator: {
    height: 1,
    backgroundColor: '#131313',
  },
});

export default QRLogsScreen;
