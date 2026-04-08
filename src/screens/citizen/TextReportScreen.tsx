import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import Geolocation from 'react-native-geolocation-service';

export default function TextReportScreen({ navigation }: any) {
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState<any>(null);

  useEffect(() => {
    Geolocation.getCurrentPosition(
      (position) => {
        setLocation(position);
      },
      (error) => {
        console.error(error);
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
    );
  }, []);

  const handleSubmit = () => {
    // API logic mock
    navigation.navigate('Confirmation');
  };

  return (
    <View className="flex-1 bg-[#0D1B2A] p-6 pt-12">
      <Text className="text-white text-2xl font-bold mb-4">Text Report</Text>
      
      <View className="flex-row items-center mb-6 bg-[#1A2744] p-3 rounded-xl">
        <View className={`w-3 h-3 rounded-full mr-3 ${location ? 'bg-green-500' : 'bg-yellow-500'}`} />
        <Text className="text-white font-bold">{location ? 'Location Acquired' : 'Fetching Location...'}</Text>
      </View>

      <TextInput
        className="bg-[#111D35] text-white p-4 rounded-2xl h-40 border border-[#2A3F6F] mb-4 align-top"
        multiline
        placeholder="Describe the incident (Hindi/Punjabi/English)"
        placeholderTextColor="#8892A4"
        value={description}
        onChangeText={setDescription}
      />

      <TextInput
        className="bg-[#111D35] text-white px-4 h-13 rounded-xl border border-[#2A3F6F] mb-8"
        placeholder="Optional Landmark"
        placeholderTextColor="#8892A4"
      />

      <TouchableOpacity 
        className="bg-[#D32F2F] h-13 rounded-2xl items-center justify-center"
        onPress={handleSubmit}
      >
        <Text className="text-white font-bold text-lg">Submit Report</Text>
      </TouchableOpacity>
    </View>
  );
}
