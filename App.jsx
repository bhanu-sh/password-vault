/* eslint-disable react-native/no-inline-styles */
/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from 'react';
import {
  StatusBar,
  useColorScheme,
  ActivityIndicator,
  View,
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AuthNavigator from './src/navigators/AuthNavigator';
import MainTabNavigator from './src/navigators/MainTabNavigator';
import { NavigationContainer } from '@react-navigation/native';

import { auth } from './src/config/firebase'; // ✅ use centralized instance
import { onAuthStateChanged, signInWithEmailAndPassword } from 'firebase/auth';
import * as Keychain from 'react-native-keychain';

export default function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const [initializing, setInitializing] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const checkAuth = async () => {
      const credentials = await Keychain.getGenericPassword();
      if (credentials) {
        try {
          await signInWithEmailAndPassword(
            auth,
            credentials.username,
            credentials.password,
          );
        } catch (e) {
          await Keychain.resetGenericPassword();
        }
      }
      setInitializing(false);
    };
    checkAuth();

    // eslint-disable-next-line no-shadow
    const unsubscribe = onAuthStateChanged(auth, user => {
      setUser(user);
      if (initializing) setInitializing(false);
    });

    return unsubscribe;
  }, []);

  if (initializing) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <NavigationContainer>
        {user ? <MainTabNavigator /> : <AuthNavigator />}
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
