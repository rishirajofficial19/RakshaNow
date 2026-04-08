import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, Animated } from 'react-native';

export default function CitizenHomeScreen({ navigation }: any) {
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        })
      ])
    ).start();
  }, [pulseAnim]);

  return (
    <View className="flex-1 bg-[#0D1B2A] p-6 relative">
      <Text className="text-white text-2xl font-bold mb-8 mt-10">Hello, Citizen</Text>

      <View className="flex-row justify-between mb-8">
        <TouchableOpacity className="bg-[#1A2744] flex-1 p-4 rounded-xl mr-2" onPress={() => navigation.navigate('MyReports')}>
          <Text className="text-white font-bold">My Reports</Text>
        </TouchableOpacity>
        <TouchableOpacity className="bg-[#1A2744] flex-1 p-4 rounded-xl ml-2">
          <Text className="text-white font-bold">How it works</Text>
        </TouchableOpacity>
      </View>

      <View className="flex-1 items-center justify-center -mt-20">
        <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
          <TouchableOpacity 
            className="bg-[#D32F2F] rounded-full w-48 h-48 items-center justify-center border-4 border-[#FF6B6B]"
            onPress={() => navigation.navigate('ReportType')}
          >
            <Text className="text-white text-4xl font-extrabold">SOS</Text>
            <Text className="text-white text-md mt-2">TAP TO REPORT</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </View>
  );
}
