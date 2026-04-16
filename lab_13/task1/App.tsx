import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {StatusBar} from 'expo-status-bar';
import HomeScreen from './src/screens/HomeScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import SettingsScreen from './src/screens/SettingsScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Stack.Navigator 
      initialRouteName="Home"
      screenOptions={{
        headerStyle: {
          backgroundColor: '#6200EE',
        },
        headerTintColor: '#fff',  
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
      >
        <Stack.Screen 
        name="Home" 
        component={HomeScreen}
        options = {{
          title: 'My App',
        }}
        />
        <Stack.Screen 
        name="Profile" 
        component={ProfileScreen}
        options = {{
          title: 'User Profile',
        }}
        />
        <Stack.Screen 
        name="Settings" 
        component={SettingsScreen}
        options = {{
          title: 'App Settings',
        }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}


