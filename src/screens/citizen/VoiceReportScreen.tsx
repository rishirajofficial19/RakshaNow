import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Voice from '@react-native-voice/voice';

export default function VoiceReportScreen({ navigation }: any) {
  const [isRecording, setIsRecording] = useState(false);
  const [results, setResults] = useState<string[]>([]);

  useEffect(() => {
    Voice.onSpeechResults = (e: any) => setResults(e.value);
    return () => {
      Voice.destroy().then(Voice.removeAllListeners);
    };
  }, []);

  const toggleRecording = async () => {
    if (isRecording) {
      await Voice.stop();
      setIsRecording(false);
      // Navigation mock to confirmation
      setTimeout(() => navigation.navigate('Confirmation'), 1000);
    } else {
      await Voice.start('en-US');
      setIsRecording(true);
    }
  };

  return (
    <View className="flex-1 bg-[#0D1B2A] p-6 pt-12 items-center">
      <Text className="text-white text-2xl font-bold mb-4 self-start">Voice Report</Text>

      <View className="flex-1 items-center justify-center">
        {isRecording && (
          <View className="w-16 h-16 rounded-full bg-[#1A2744] absolute scale-150 opacity-50" />
        )}
        <TouchableOpacity 
          className={`w-32 h-32 rounded-full items-center justify-center border-4 ${isRecording ? 'bg-[#FF6B6B] border-[#D32F2F]' : 'bg-[#D32F2F] border-[#FF6B6B]'}`}
          onPress={toggleRecording}
        >
          <Text className="text-white font-bold">{isRecording ? 'STOP' : 'REC'}</Text>
        </TouchableOpacity>
        <Text className="text-[#8892A4] mt-8 text-center text-lg px-6">
          {isRecording ? "Listening... Speak clearly." : "Tap to start recording."}
        </Text>

        <Text className="text-white mt-4">{results[0]}</Text>
      </View>
    </View>
  );
}
