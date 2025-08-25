/* eslint-disable react-native/no-inline-styles */
// screens/Home.js
import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  Alert,
  useColorScheme,
  Modal,
  TextInput,
} from 'react-native';
import { auth, db } from '../config/firebase';
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  where,
} from 'firebase/firestore';
import { SafeAreaView } from 'react-native-safe-area-context';
import { encryptPassword } from '../utils/encryption';
import PasswordCard from '../components/PasswordCard';

export default function Home({ navigation }) {
  const isDarkMode = useColorScheme() === 'dark';
  const [passwords, setPasswords] = useState([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [site, setSite] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  // 🔥 Fetch passwords from Firestore
  useEffect(() => {
    const q = query(
      collection(db, 'passwords'),
      where('userId', '==', auth.currentUser?.uid),
    );

    const unsubscribe = onSnapshot(q, snapshot => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));
      setPasswords(data);
    });

    return () => unsubscribe();
  }, []);

  const handleAddPassword = async () => {
    if (!site || !username || !password) {
      Alert.alert('Error', 'All fields are required');
      return;
    }

    try {
      await addDoc(collection(db, 'passwords'), {
        site,
        username,
        password: encryptPassword(password),
        userId: auth.currentUser?.uid,
        createdAt: new Date(),
      });
      setSite('');
      setUsername('');
      setPassword('');
      setModalVisible(false);
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  const renderItem = ({ item }) => (
    <PasswordCard item={item} isDarkMode={isDarkMode} />
  );

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: isDarkMode ? '#000' : '#fff' },
      ]}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.title, isDarkMode && { color: '#fff' }]}>
          🔐 Password Vault
        </Text>
        <Text style={[styles.subTitle, isDarkMode && { color: '#fff' }]}>
          Nyvexa Tech
        </Text>
      </View>

      {/* Password List */}
      <FlatList
        data={passwords}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 100 }}
        ListEmptyComponent={
          <Text
            style={{ textAlign: 'center', color: isDarkMode ? '#888' : '#555' }}
          >
            No passwords yet. Add one!
          </Text>
        }
      />

      {/* Add Button */}
      <TouchableOpacity
        style={styles.addBtn}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.addText}>＋ Add Password</Text>
      </TouchableOpacity>

      {/* Add Password Modal */}
      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View
            style={[
              styles.modalContent,
              { backgroundColor: isDarkMode ? '#222' : '#fff' },
            ]}
          >
            <Text style={[styles.modalTitle, isDarkMode && { color: '#fff' }]}>
              Add New Password
            </Text>
            <TextInput
              placeholder="Site (e.g. Gmail)"
              placeholderTextColor="#888"
              value={site}
              onChangeText={setSite}
              style={[
                styles.input,
                { color: isDarkMode ? '#fff' : '#000' },
                isDarkMode && { borderColor: '#555' },
              ]}
            />
            <TextInput
              placeholder="Username"
              placeholderTextColor="#888"
              value={username}
              onChangeText={setUsername}
              style={[
                styles.input,
                { color: isDarkMode ? '#fff' : '#000' },
                isDarkMode && { borderColor: '#555' },
              ]}
            />
            <TextInput
              placeholder="Password"
              placeholderTextColor="#888"
              value={password}
              secureTextEntry
              onChangeText={setPassword}
              style={[
                styles.input,
                { color: isDarkMode ? '#fff' : '#000' },
                isDarkMode && { borderColor: '#555' },
              ]}
            />
            <View style={styles.modalActions}>
              <TouchableOpacity
                style={[styles.cancelBtn]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={{ color: '#fff' }}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.saveBtn]}
                onPress={handleAddPassword}
              >
                <Text style={{ color: '#fff' }}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: { fontSize: 22, fontWeight: 'bold', color: '#333' },
  logoutBtn: {
    backgroundColor: '#e74c3c',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  subTitle: { fontSize: 18, fontWeight: '600', color: '#666' },
  logoutText: { color: '#fff', fontWeight: 'bold' },
  card: {
    backgroundColor: '#f5f5f5',
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
  },
  site: { fontSize: 18, fontWeight: 'bold', color: '#2c3e50' },
  detail: { fontSize: 14, color: '#555' },
  addBtn: {
    backgroundColor: '#3498db',
    padding: 15,
    borderRadius: 30,
    position: 'absolute',
    bottom: 20,
    right: 20,
  },
  addText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '85%',
    padding: 20,
    borderRadius: 12,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cancelBtn: {
    backgroundColor: '#e74c3c',
    padding: 10,
    borderRadius: 8,
  },
  saveBtn: {
    backgroundColor: '#2ecc71',
    padding: 10,
    borderRadius: 8,
  },
});
