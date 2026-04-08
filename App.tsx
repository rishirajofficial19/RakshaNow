import './global.css';

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import SplashScreen from './src/screens/SplashScreen';
import AuthStack from './src/navigation/AuthStack';
import CitizenTabs from './src/navigation/CitizenTabs';
import ResponderStack from './src/navigation/ResponderStack';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="AuthStack" component={AuthStack} />
        <Stack.Screen name="CitizenTabs" component={CitizenTabs} />
        <Stack.Screen name="ResponderStack" component={ResponderStack} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
