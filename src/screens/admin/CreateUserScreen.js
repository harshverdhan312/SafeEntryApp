import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ActionButton from '../../components/ActionButton';

const CreateUserScreen = ({ navigation }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('USER'); // Default role
  const [phone, setPhone] = useState('');

  const handleCreate = () => {
    if (!name || !email) {
      Alert.alert('Validation Error', 'Name and Email are required.');
      return;
    }
    Alert.alert('Success', `${role} ${name} has been created successfully.`, [
      { text: 'OK', onPress: () => navigation.goBack() }
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.headerText}>NEW ACCESS PROFILE</Text>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>FULL NAME</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. Jane Doe"
            placeholderTextColor="#474747"
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>EMAIL ADDRESS</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. jane@company.com"
            placeholderTextColor="#474747"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>PHONE NUMBER</Text>
          <TextInput
            style={styles.input}
            placeholder="+1 (555) 000-0000"
            placeholderTextColor="#474747"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>ROLE ASSIGNMENT</Text>
          <View style={styles.roleSelector}>
            <TouchableOpacity 
              style={[styles.roleButton, role === 'USER' && styles.roleButtonActive]} 
              onPress={() => setRole('USER')}
            >
              <Text style={[styles.roleText, role === 'USER' && styles.roleTextActive]}>USER</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.roleButton, role === 'GUARD' && styles.roleButtonActive]} 
              onPress={() => setRole('GUARD')}
            >
              <Text style={[styles.roleText, role === 'GUARD' && styles.roleTextActive]}>GUARD</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.roleButton, role === 'ADMIN' && styles.roleButtonActive]} 
              onPress={() => setRole('ADMIN')}
            >
              <Text style={[styles.roleText, role === 'ADMIN' && styles.roleTextActive]}>ADMIN</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.actionContainer}>
          <ActionButton 
            label="PROVISION ACCESS" 
            icon="key" 
            primary 
            onPress={handleCreate} 
          />
          <TouchableOpacity style={styles.cancelButton} onPress={() => navigation.goBack()}>
            <Text style={styles.cancelText}>CANCEL</Text>
          </TouchableOpacity>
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
    paddingTop: 30,
  },
  headerText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontFamily: 'Manrope_700Bold',
    letterSpacing: 2,
    marginBottom: 30,
  },
  inputGroup: {
    marginBottom: 25,
  },
  label: {
    color: '#C6C6C6',
    fontSize: 10,
    fontFamily: 'Inter_400Regular',
    letterSpacing: 2,
    marginBottom: 10,
  },
  input: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'Inter_400Regular',
    borderBottomWidth: 1,
    borderBottomColor: '#2A2A2A',
    paddingVertical: 10,
  },
  roleSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  roleButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: '#1F1F1F',
    marginHorizontal: 5,
  },
  roleButtonActive: {
    borderBottomColor: '#FFFFFF',
  },
  roleText: {
    color: '#474747',
    fontSize: 12,
    fontFamily: 'Manrope_700Bold',
    letterSpacing: 1,
  },
  roleTextActive: {
    color: '#FFFFFF',
  },
  actionContainer: {
    marginTop: 40,
  },
  cancelButton: {
    alignItems: 'center',
    paddingVertical: 15,
  },
  cancelText: {
    color: '#C6C6C6',
    fontSize: 12,
    fontFamily: 'Manrope_700Bold',
    letterSpacing: 2,
  },
});

export default CreateUserScreen;
