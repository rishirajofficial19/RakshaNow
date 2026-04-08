import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function RegisterScreen({ navigation }: any) {
  const [role, setRole] = useState('citizen');

  const handleRegister = async () => {
    await AsyncStorage.setItem('token', 'mock_token');
    await AsyncStorage.setItem('role', role);
    navigation.replace(role === 'responder' ? 'ResponderStack' : 'CitizenTabs');
  };

  return (
    <View className="flex-1 bg-[#0D1B2A] p-6 justify-center">
      <Text className="text-white text-3xl font-bold mb-8 text-center">Register</Text>
      
      <TextInput placeholder="Full Name" placeholderTextColor="#8892A4" className="bg-[#111D35] h-13 rounded-xl px-4 text-white mb-4 border border-[#2A3F6F]" />
      <TextInput placeholder="Phone Directory" placeholderTextColor="#8892A4" className="bg-[#111D35] h-13 rounded-xl px-4 text-white mb-4 border border-[#2A3F6F]" />

      <View className="flex-row mb-8 space-x-4">
        <TouchableOpacity onPress={() => setRole('citizen')} className={`flex-1 h-13 rounded-xl items-center justify-center border border-[#2A3F6F] ${role === 'citizen' ? 'bg-[#D32F2F]' : 'bg-[#1A2744]'}`}>
          <Text className="text-white font-bold">Citizen</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setRole('responder')} className={`flex-1 h-13 rounded-xl items-center justify-center border border-[#2A3F6F] ${role === 'responder' ? 'bg-[#D32F2F]' : 'bg-[#1A2744]'}`}>
          <Text className="text-white font-bold">Responder</Text>
        </TouchableOpacity>
      </View>
      
      <TouchableOpacity onPress={handleRegister} className="bg-[#D32F2F] h-13 rounded-2xl items-center justify-center mb-4">
        <Text className="text-white font-bold text-lg">Register</Text>
      </TouchableOpacity>
    </View>
  );
}
