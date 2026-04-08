import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';

export default function ResponderDashboardScreen() {
  const [incidents, setIncidents] = useState([
    { id: '1', type: 'Accident', severity: 'High', status: 'Active', location: 'Main Street' },
    { id: '2', type: 'Fire', severity: 'Critical', status: 'Dispatched', location: 'Downtown' },
  ]);

  useEffect(() => {
    // Polling mock
    const interval = setInterval(() => {
      console.log('Polling GET /responder/dashboard');
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <View className="flex-1 bg-[#0D1B2A] p-6 pt-12">
      <Text className="text-white text-2xl font-bold mb-6">Responder Dashboard</Text>
      
      <View className="flex-row justify-between mb-6">
        <View className="bg-[#1A2744] flex-1 p-4 rounded-xl mr-2 items-center border border-[#2A3F6F]">
          <Text className="text-[#FF6B6B] text-2xl font-bold">4</Text>
          <Text className="text-[#8892A4] text-xs">Active</Text>
        </View>
        <View className="bg-[#1A2744] flex-1 p-4 rounded-xl mx-1 items-center border border-[#2A3F6F]">
          <Text className="text-yellow-500 text-2xl font-bold">2</Text>
          <Text className="text-[#8892A4] text-xs">Dispatched</Text>
        </View>
        <View className="bg-[#1A2744] flex-1 p-4 rounded-xl ml-2 items-center border border-[#2A3F6F]">
          <Text className="text-[#1B8A5A] text-2xl font-bold">12</Text>
          <Text className="text-[#8892A4] text-xs">Resolved</Text>
        </View>
      </View>

      <FlatList
        data={incidents}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View className="bg-[#111D35] p-4 rounded-xl mb-4 border border-[#2A3F6F]">
            <View className="flex-row justify-between mb-2">
              <Text className="text-white font-bold text-lg">{item.type} <Text className="text-[#8892A4] text-sm">#{item.id}</Text></Text>
              <Text className="text-[#D32F2F] font-bold">{item.severity}</Text>
            </View>
            <Text className="text-[#8892A4] mb-4">{item.location}</Text>
            
            <View className="flex-row justify-between items-center">
              <Text className="text-[#1B8A5A] font-bold">{item.status}</Text>
              <TouchableOpacity className="bg-[#1A2744] px-4 py-2 rounded-lg border border-[#2A3F6F]">
                <Text className="text-white">Update Status</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}
