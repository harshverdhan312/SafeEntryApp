import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView, TouchableOpacity } from 'react-native';

const MOCK_HISTORY = [
  { id: '1', code: '#QR-8821-B', status: 'UNUSED', date: 'OCT 25, 2026', gate: 'None', time: '-' },
  { id: '2', code: '#QR-9104-X', status: 'USED', date: 'OCT 24, 2026', gate: 'Main Entrance', time: '14:32' },
  { id: '3', code: '#QR-4452-Z', status: 'EXPIRED', date: 'OCT 23, 2026', gate: 'None', time: '-' },
  { id: '4', code: '#QR-1102-M', status: 'USED', date: 'OCT 20, 2026', gate: 'North Gate', time: '09:15' },
  { id: '5', code: '#QR-7041-K', status: 'USED', date: 'OCT 18, 2026', gate: 'South Gate', time: '18:45' },
  { id: '6', code: '#QR-3310-L', status: 'EXPIRED', date: 'OCT 15, 2026', gate: 'None', time: '-' },
];

const QRHistoryScreen = () => {
  const [filter, setFilter] = useState('ALL'); // ALL, USED, UNUSED, EXPIRED

  const filteredHistory = MOCK_HISTORY.filter(
    item => filter === 'ALL' || item.status === filter
  );

  const renderItem = ({ item }) => (
    <View style={styles.historyCard}>
      <View style={styles.cardHeader}>
        <Text style={styles.codeText}>{item.code}</Text>
        <Text style={styles.dateText}>{item.date}</Text>
      </View>
      <View style={styles.cardDetails}>
        <View style={styles.gateInfo}>
          <Text style={styles.gateLabel}>GATE</Text>
          <Text style={styles.gateValue}>{item.gate}</Text>
        </View>
        <View style={styles.timeInfo}>
          <Text style={styles.gateLabel}>TIME</Text>
          <Text style={styles.gateValue}>{item.time}</Text>
        </View>
        <View style={styles.statusBadge}>
          <Text style={[
            styles.statusText,
            item.status === 'UNUSED' ? styles.statusUnused :
            item.status === 'USED' ? styles.statusUsed : styles.statusExpired
          ]}>
            {item.status}
          </Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.filterContainer}>
        {['ALL', 'UNUSED', 'USED', 'EXPIRED'].map(f => (
          <TouchableOpacity 
            key={f} 
            style={[styles.filterButton, filter === f && styles.filterButtonActive]}
            onPress={() => setFilter(f)}
          >
            <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>{f}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filteredHistory}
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
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#1A1A1A',
    justifyContent: 'space-between',
  },
  filterButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#333333',
  },
  filterButtonActive: {
    backgroundColor: '#FFFFFF',
    borderColor: '#FFFFFF',
  },
  filterText: {
    fontSize: 10,
    fontFamily: 'Manrope_700Bold',
    color: '#919191',
    letterSpacing: 1,
  },
  filterTextActive: {
    color: '#000000',
  },
  listContainer: {
    padding: 20,
  },
  historyCard: {
    paddingVertical: 20,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  codeText: {
    fontSize: 16,
    fontFamily: 'Manrope_700Bold',
    color: '#FFFFFF',
    letterSpacing: 2,
  },
  dateText: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: '#919191',
  },
  cardDetails: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  gateInfo: {
    flex: 2,
  },
  timeInfo: {
    flex: 1,
  },
  gateLabel: {
    fontSize: 9,
    fontFamily: 'Inter_400Regular',
    color: '#666666',
    letterSpacing: 2,
    marginBottom: 4,
  },
  gateValue: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#FFFFFF',
  },
  statusBadge: {
    flex: 1,
    alignItems: 'flex-end',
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
  separator: {
    height: 1,
    backgroundColor: '#1A1A1A',
  },
});

export default QRHistoryScreen;
