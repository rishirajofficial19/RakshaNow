import React, { useEffect } from 'react';
import { View, Text, Animated } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

export default function SplashScreen() {
  const navigation = useNavigation<any>();
  const progress = React.useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: 1,
      duration: 3000,
      useNativeDriver: false,
    }).start();

    setTimeout(async () => {
      const role = await AsyncStorage.getItem('role');
      if (role === 'responder') {
        navigation.replace('ResponderStack');
      } else if (role === 'citizen') {
        navigation.replace('CitizenTabs');
      } else {
        navigation.replace('AuthStack');
      }
    }, 3000);
  }, []);

  return (
    <View className="flex-1 bg-[#0D1B2A] items-center justify-center">
      <Text className="text-white text-3xl font-bold mb-10">RakshaNow</Text>
      <View className="w-64 h-2 bg-[#1a2744] rounded-full overflow-hidden">
        <Animated.View
          className="h-full bg-[#D32F2F]"
          style={{
            width: progress.interpolate({
              inputRange: [0, 1],
              outputRange: ['0%', '100%']
            })
          }}
        />
      </View>
    </View>
  );
}
