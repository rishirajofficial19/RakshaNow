import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

export default function ConfirmationScreen({ navigation }: any) {
  return (
    <View className="flex-1 bg-[#0D1B2A] p-6 items-center justify-center">
      <View className="w-24 h-24 rounded-full bg-green-500/20 items-center justify-center mb-8 border border-[#1B8A5A]">
        <Text className="text-[#1B8A5A] text-4xl font-bold">✓</Text>
      </View>
      
      <Text className="text-white text-2xl font-bold mb-2">Report Submitted</Text>
      <Text className="text-[#8892A4] mb-8 text-center">Your incident ID is #RN-1204</Text>

      <View className="bg-[#1A2744] w-full p-4 rounded-xl mb-12 border border-[#2A3F6F]">
        <Text className="text-[#FF6B6B] font-bold mb-2">AI Analysis Result</Text>
        <Text className="text-white font-bold">Type: Medical Emergency</Text>
        <Text className="text-white font-bold">Severity: High</Text>
        <Text className="text-[#8892A4] mt-2">Recommended Service: Ambulance dispatched to location.</Text>
      </View>

      <TouchableOpacity 
        className="bg-[#111D35] border border-[#2A3F6F] h-13 w-full rounded-xl items-center justify-center mb-4"
        onPress={() => navigation.navigate('CitizenHomeScreen')}
      >
        <Text className="text-white font-bold">Go to Home</Text>
      </TouchableOpacity>
    </View>
  );
}
