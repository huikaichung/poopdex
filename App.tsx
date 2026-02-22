import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useState } from 'react';

// Screens
import HomeScreen from './src/screens/HomeScreen';
import CameraScreen from './src/screens/CameraScreen';
import ResultScreen from './src/screens/ResultScreen';
import DexScreen from './src/screens/DexScreen';

export type RootStackParamList = {
  Home: undefined;
  Camera: undefined;
  Result: { imageUri: string };
  Dex: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#1a1a2e',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          contentStyle: {
            backgroundColor: '#0f0f1a',
          },
        }}
      >
        <Stack.Screen 
          name="Home" 
          component={HomeScreen}
          options={{ 
            headerShown: false,
          }}
        />
        <Stack.Screen 
          name="Camera" 
          component={CameraScreen}
          options={{ 
            title: '📸 拍攝',
            presentation: 'modal',
          }}
        />
        <Stack.Screen 
          name="Result" 
          component={ResultScreen}
          options={{ 
            title: '分析結果',
          }}
        />
        <Stack.Screen 
          name="Dex" 
          component={DexScreen}
          options={{ 
            title: '💩 便便圖鑑',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
