import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import DashboardScreen from '../screens/admin/DashboardScreen';
import CreateUserScreen from '../screens/admin/CreateUserScreen';
import UsersListScreen from '../screens/admin/UsersListScreen';
import QRLogsScreen from '../screens/admin/QRLogsScreen';

const Stack = createStackNavigator();

const AdminStack = () => (
  <Stack.Navigator
    screenOptions={{
      headerStyle: { backgroundColor: '#000000' },
      headerTintColor: '#FFFFFF',
      headerTitleStyle: { fontWeight: 'bold', letterSpacing: 1 },
      headerBackTitleVisible: false,
    }}
  >
    <Stack.Screen name="AdminDashboard" component={DashboardScreen} options={{ title: 'DASHBOARD' }} />
    <Stack.Screen name="CreateUser" component={CreateUserScreen} options={{ title: 'CREATE USER' }} />
    <Stack.Screen name="UsersList" component={UsersListScreen} options={{ title: 'ALL USERS' }} />
    <Stack.Screen name="QRLogs" component={QRLogsScreen} options={{ title: 'QR LOGS' }} />
  </Stack.Navigator>
);

export default AdminStack;
