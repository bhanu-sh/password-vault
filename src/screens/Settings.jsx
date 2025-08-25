// Settings.js
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  useColorScheme,
} from 'react-native';
import { auth } from '../config/firebase';
import { signOut, sendPasswordResetEmail } from 'firebase/auth';

export default function Settings() {
  const scheme = useColorScheme();
  const user = auth.currentUser;

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      Alert.alert('Logout Failed', error.message);
    }
  };

  const handlePasswordReset = async () => {
    if (user?.email) {
      try {
        await sendPasswordResetEmail(auth, user.email);
        Alert.alert(
          'Password Reset',
          `A reset link has been sent to your email. If you don't see it, check your spam folder.`,
        );
      } catch (error) {
        Alert.alert('Error', error.message);
      }
    } else {
      Alert.alert('No Email Found', 'This account has no email associated.');
    }
  };

  const isDark = scheme === 'dark';
  const styles = getStyles(isDark);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>

      {user && (
        <View style={styles.userInfo}>
          <Text style={styles.label}>Logged in as:</Text>
          <Text style={styles.value}>{user.email || 'No Email'}</Text>
        </View>
      )}

      <TouchableOpacity style={styles.button} onPress={handlePasswordReset}>
        <Text style={styles.buttonText}>Change Password</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.logoutButton]}
        onPress={handleLogout}
      >
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const getStyles = isDark =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
      backgroundColor: isDark ? '#121212' : '#f9f9f9',
    },
    title: {
      fontSize: 28,
      fontWeight: '700',
      marginBottom: 30,
      color: isDark ? '#fff' : '#000',
    },
    userInfo: {
      marginBottom: 40,
      alignItems: 'center',
    },
    label: {
      fontSize: 16,
      color: isDark ? '#bbb' : '#444',
    },
    value: {
      fontSize: 18,
      fontWeight: '600',
      color: isDark ? '#fff' : '#000',
      marginTop: 4,
    },
    subValue: {
      fontSize: 12,
      color: isDark ? '#888' : '#666',
      marginTop: 2,
    },
    button: {
      height: 50,
      width: '70%',
      backgroundColor: '#007bff',
      borderRadius: 8,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 15,
    },
    logoutButton: {
      backgroundColor: '#dc3545',
    },
    buttonText: {
      color: '#fff',
      fontSize: 16,
      fontWeight: '600',
    },
  });
