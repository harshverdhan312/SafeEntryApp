import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import DashboardScreen from '../screens/user/DashboardScreen';
import GenerateQRScreen from '../screens/user/GenerateQRScreen';
import QRDetailScreen from '../screens/user/QRDetailScreen';
import QRHistoryScreen from '../screens/user/QRHistoryScreen';

const Stack = createStackNavigator();

const UserStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: '#000000' },
      headerTintColor: '#FFFFFF',
      headerTitleStyle: { fontWeight: 'bold', letterSpacing: 1 },
      headerBackTitleVisible: false,
    }}
  >
    <Stack.Screen name="UserDashboard" component={DashboardScreen} options={{ title: 'DASHBOARD' }} />
    <Stack.Screen name="GenerateQR" component={GenerateQRScreen} options={{ title: 'GENERATE PASS' }} />
    <Stack.Screen name="QRDetail" component={QRDetailScreen} options={{ title: 'QR PASS' }} />
    <Stack.Screen name="QRHistory" component={QRHistoryScreen} options={{ title: 'HISTORY' }} />
  </Stack.Navigator>
);

export default UserStack;
