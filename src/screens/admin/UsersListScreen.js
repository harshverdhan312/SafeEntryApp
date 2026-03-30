import React from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const MOCK_USERS = [
  { id: '1', name: 'Eleanor Vance', role: 'ADMIN', lastActive: '2 mins ago' },
  { id: '2', name: 'James Holden', role: 'GUARD', lastActive: '1 hr ago' },
  { id: '3', name: 'Naomi Nagata', role: 'USER', lastActive: '5 hrs ago' },
  { id: '4', name: 'Amos Burton', role: 'GUARD', lastActive: '12 hrs ago' },
  { id: '5', name: 'Chrisjen Avasarala', role: 'ADMIN', lastActive: '1 day ago' },
];

const UsersListScreen = () => {
  const renderItem = ({ item }) => (
    <View style={styles.userCard}>
      <View style={styles.userInfo}>
        <Text style={styles.userName}>{item.name}</Text>
        <Text style={styles.userMeta}>Last Active: {item.lastActive}</Text>
      </View>
      <View style={styles.roleBadgeContainer}>
        <View style={[styles.roleBadge, { backgroundColor: getRoleColor(item.role) }]}>
          <Text style={styles.roleText}>{item.role}</Text>
        </View>
        <TouchableOpacity style={styles.moreButton}>
          <Ionicons name="ellipsis-vertical" size={20} color="#C6C6C6" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={MOCK_USERS}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContainer}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </SafeAreaView>
  );
};

const getRoleColor = (role) => {
  switch (role) {
    case 'ADMIN': return '#2A2A2A'; 
    case 'GUARD': return '#1F1F1F';
    case 'USER': return '#0E0E0E';
    default: return '#1F1F1F';
  }
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  listContainer: {
    padding: 20,
  },
  userCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'Manrope_700Bold',
    marginBottom: 4,
  },
  userMeta: {
    color: '#919191',
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
  },
  roleBadgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  roleBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
    marginRight: 10,
  },
  roleText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontFamily: 'Manrope_700Bold',
    letterSpacing: 1,
  },
  moreButton: {
    padding: 5,
  },
  separator: {
    height: 1,
    backgroundColor: '#131313',
  },
});

export default UsersListScreen;
