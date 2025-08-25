/* eslint-disable react-native/no-inline-styles */
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { decryptPassword } from '../utils/encryption';

const PasswordCard = ({ item, isDarkMode }) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View style={[styles.card, isDarkMode && { backgroundColor: '#333' }]}>
      <Text style={[styles.site, isDarkMode && { color: '#fff' }]}>
        {item.site}
      </Text>
      <Text style={[styles.detail, isDarkMode && { color: '#ccc' }]}>
        Username: {item.username}
      </Text>
      <Text style={[styles.detail, isDarkMode && { color: '#ccc' }]}>
        Password: {showPassword ? decryptPassword(item.password) : '••••••••'}
      </Text>

      <TouchableOpacity
        onPress={() => setShowPassword(!showPassword)}
        style={styles.toggleBtn}
      >
        <Text style={styles.toggleText}>{showPassword ? 'Hide' : 'Show'}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default PasswordCard;

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    backgroundColor: '#f4f4f4',
  },
  site: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  detail: {
    fontSize: 14,
    marginTop: 4,
  },
  toggleBtn: {
    marginTop: 8,
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: '#2980b9',
    borderRadius: 6,
  },
  toggleText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
});
