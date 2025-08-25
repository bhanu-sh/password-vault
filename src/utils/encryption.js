import CryptoJS from 'crypto-js';
import { SECRET_KEY } from '@env';

// Encrypt
export const encryptPassword = password => {
  return CryptoJS.AES.encrypt(password, SECRET_KEY).toString();
};

// Decrypt
export const decryptPassword = cipherText => {
  try {
    const bytes = CryptoJS.AES.decrypt(cipherText, SECRET_KEY);
    return bytes.toString(CryptoJS.enc.Utf8);
  } catch (error) {
    console.error('Decryption error:', error);
    return null;
  }
};
