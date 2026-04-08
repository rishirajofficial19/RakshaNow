import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

export default function ReportTypeScreen({ navigation }: any) {
  return (
    <View className="flex-1 justify-end">
      {/* Background overlay */}
      <View className="absolute inset-0 bg-black/60" />
      
      {/* Bottom Sheet Modal Mock */}
      <View className="bg-[#1A2744] rounded-t-3xl p-6 h-1/2">
        <View className="w-12 h-1 bg-[#2A3F6F] rounded-full self-center mb-6" />
        <Text className="text-white text-2xl font-bold mb-6 text-center">Choose Report Type</Text>
        
        <TouchableOpacity 
          className="bg-[#111D35] border border-[#2A3F6F] p-5 rounded-2xl mb-4 items-center"
          onPress={() => navigation.navigate('VoiceReport')}
        >
          <Text className="text-[#FF6B6B] text-xl font-bold mb-1">Voice Report</Text>
          <Text className="text-[#8892A4]">Speak in Hindi, Punjabi, or English</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          className="bg-[#111D35] border border-[#2A3F6F] p-5 rounded-2xl mb-4 items-center"
          onPress={() => navigation.navigate('TextReport')}
        >
          <Text className="text-[#FF6B6B] text-xl font-bold mb-1">Text Report</Text>
          <Text className="text-[#8892A4]">Type details of the incident</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          className="mt-2 p-3 items-center"
          onPress={() => navigation.goBack()}
        >
          <Text className="text-white font-bold text-lg">Cancel</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
