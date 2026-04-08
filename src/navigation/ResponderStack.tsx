import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ResponderDashboardScreen from '../screens/responder/ResponderDashboardScreen';

const Stack = createNativeStackNavigator();

export default function ResponderStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ResponderDashboard" component={ResponderDashboardScreen} />
    </Stack.Navigator>
  );
}
