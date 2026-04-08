import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CitizenHomeScreen from '../screens/citizen/CitizenHomeScreen';
import MyReportsScreen from '../screens/citizen/MyReportsScreen';
import TextReportScreen from '../screens/citizen/TextReportScreen';
import VoiceReportScreen from '../screens/citizen/VoiceReportScreen';
import ConfirmationScreen from '../screens/citizen/ConfirmationScreen';
import ReportTypeScreen from '../screens/citizen/ReportTypeScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="CitizenHomeScreen" component={CitizenHomeScreen} />
      <Stack.Screen name="ReportType" component={ReportTypeScreen} options={{ presentation: 'transparentModal' }} />
      <Stack.Screen name="TextReport" component={TextReportScreen} />
      <Stack.Screen name="VoiceReport" component={VoiceReportScreen} />
      <Stack.Screen name="Confirmation" component={ConfirmationScreen} />
    </Stack.Navigator>
  );
}

export default function CitizenTabs() {
  return (
    <Tab.Navigator 
      screenOptions={{ 
        headerShown: false,
        tabBarStyle: { backgroundColor: '#1A2744', borderTopColor: '#2A3F6F' },
        tabBarActiveTintColor: '#FF6B6B',
        tabBarInactiveTintColor: '#8892A4'
      }}
    >
      <Tab.Screen name="Home" component={HomeStack} />
      <Tab.Screen name="MyReports" component={MyReportsScreen} />
    </Tab.Navigator>
  );
}
