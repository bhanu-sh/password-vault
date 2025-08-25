/* eslint-disable react/no-unstable-nested-components */
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Home from '../screens/Home';
import Settings from '../screens/Settings';
import { Feather } from '@react-native-vector-icons/feather';
import { useColorScheme } from 'react-native';

const Tab = createBottomTabNavigator();

export default function MainTabNavigator() {
  const isDarkMode = useColorScheme() === 'dark';
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: isDarkMode ? '#fff' : '#000',
        tabBarInactiveTintColor: isDarkMode ? '#888' : '#555',
        tabBarStyle: {
          backgroundColor: isDarkMode ? '#222' : '#f9f9f9',
          height: 60,
          paddingBottom: 5,
        },
      }}
    >
      <Tab.Screen
        name="Vault"
        component={Home}
        options={{
          tabBarIcon: ({ color }) => (
            <Feather name="lock" size={24} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Settings"
        component={Settings}
        options={{
          tabBarIcon: ({ color }) => (
            <Feather name="settings" size={24} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
