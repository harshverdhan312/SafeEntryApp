import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { View, ActivityIndicator } from 'react-native';
import { useAuth } from '../store/AuthContext';
import AuthStack from './AuthStack';
import AdminStack from './AdminStack';
import UserStack from './UserStack';
import GuardStack from './GuardStack';

const RootNavigator = () => {
  const { role, loading, token } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, backgroundColor: '#000000', justifyContent: 'center' }}>
        <ActivityIndicator size="large" color="#FFFFFF" />
      </View>
    );
  }

  const renderStack = () => {
    if (!token) return <AuthStack />;

    switch (role) {
      case 'ADMIN':
        return <AdminStack />;
      case 'USER':
        return <UserStack />;
      case 'GUARD':
        return <GuardStack />;
      default:
        return <AuthStack />;
    }
  };

  return (
    <NavigationContainer>
      {renderStack()}
    </NavigationContainer>
  );
};

export default RootNavigator;
