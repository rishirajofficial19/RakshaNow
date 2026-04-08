import React from 'react';
import { View, Text, FlatList } from 'react-native';

export default function MyReportsScreen() {
  const data = [
    { id: '1', type: 'Accident', severity: 'High', status: 'Dispatched', time: '10 min ago' },
    { id: '2', type: 'Fire', severity: 'Critical', status: 'Resolved', time: '2 days ago' },
  ];

  return (
    <View className="flex-1 bg-[#0D1B2A] p-6 pt-12">
      <Text className="text-white text-2xl font-bold mb-6">My Reports</Text>
      
      <FlatList
        data={data}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View className="bg-[#1A2744] p-4 rounded-xl mb-4 border border-[#2A3F6F]">
            <View className="flex-row justify-between mb-2">
              <Text className="text-[#FF6B6B] font-bold text-lg">{item.type}</Text>
              <Text className={`font-bold px-2 py-1 rounded bg-[#111D35] ${item.severity === 'Critical' ? 'text-[#D32F2F]' : 'text-yellow-500'}`}>{item.severity}</Text>
            </View>
            <View className="flex-row justify-between">
              <Text className="text-[#8892A4]">{item.time}</Text>
              <Text className="text-[#1B8A5A] font-bold">{item.status}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}
