import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import DashboardScreen from '../screens/guard/DashboardScreen';
import ScannerScreen from '../screens/guard/ScannerScreen';
import ManualEntryScreen from '../screens/guard/ManualEntryScreen';
import ScanResultScreen from '../screens/guard/ScanResultScreen';

const Stack = createStackNavigator();

const GuardStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: '#000000' },
      headerTintColor: '#FFFFFF',
      headerTitleStyle: { fontWeight: 'bold', letterSpacing: 1 },
      headerBackTitleVisible: false,
    }}
  >
    <Stack.Screen name="GuardDashboard" component={DashboardScreen} options={{ title: 'GUARD' }} />
    <Stack.Screen name="Scanner" component={ScannerScreen} options={{ title: 'SCANNER' }} />
    <Stack.Screen name="ManualEntry" component={ManualEntryScreen} options={{ title: 'MANUAL ENTRY' }} />
    <Stack.Screen name="ScanResult" component={ScanResultScreen} options={{ title: 'RESULT' }} />
  </Stack.Navigator>
);

export default GuardStack;
