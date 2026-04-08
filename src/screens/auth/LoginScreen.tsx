import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../../api';

export default function LoginScreen({ navigation }: any) {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    try {
      // const response = await api.post('/auth/login', { phone, password });
      // const { token, role } = response.data;
      const role = 'citizen'; // MOCK
      await AsyncStorage.setItem('token', 'mock_token');
      await AsyncStorage.setItem('role', role);
      navigation.replace(role === 'responder' ? 'ResponderStack' : 'CitizenTabs');
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <View className="flex-1 bg-[#0D1B2A] p-6 justify-center">
      <Text className="text-white text-3xl font-bold mb-8 text-center">Login</Text>
      
      <TextInput
        placeholder="Phone Number"
        placeholderTextColor="#8892A4"
        className="bg-[#111D35] h-13 rounded-xl px-4 text-white mb-4 border border-[#2A3F6F]"
        value={phone}
        onChangeText={setPhone}
      />
      
      <TextInput
        placeholder="Password"
        placeholderTextColor="#8892A4"
        className="bg-[#111D35] h-13 rounded-xl px-4 text-white mb-8 border border-[#2A3F6F]"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      
      <TouchableOpacity
        className="bg-[#D32F2F] h-13 rounded-2xl items-center justify-center mb-4"
        onPress={handleLogin}
      >
        <Text className="text-white font-bold text-lg">Login</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Register')}>
        <Text className="text-[#8892A4] text-center">Don't have an account? <Text className="text-[#FF6B6B]">Register</Text></Text>
      </TouchableOpacity>
    </View>
  );
}
