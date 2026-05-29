import React, { useState, useEffect } from 'react';
import { View, TextInput, Button, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import apiClient from '../api/apiClient';

const LoginScreen = ({ navigation }: any) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Tự động kiểm tra: Nếu có token rồi thì cho vào Home luôn
  useEffect(() => {
    const checkToken = async () => {
      const token = await AsyncStorage.getItem('authToken');
      if (token) {
        navigation.replace('Home');
      }
    };
    checkToken();
  }, []);

  const handleSubmit = async () => {
    try {
      const result = await apiClient.signIn(email, password);
      
      // Nếu có token, lưu vào máy và nhảy sang Home
      if (result.access_token) {
        await AsyncStorage.setItem('authToken', result.access_token);
        navigation.replace('Home');
      }
    } catch (error: any) {
      console.error('LỖI TỪ BACKEND:', JSON.stringify(error.response?.data, null, 2));
      Alert.alert("Đăng nhập thất bại", "Vui lòng kiểm tra lại Email và Mật khẩu");
    }
  };

  return (
    <View style={styles.container}>
      <TextInput 
        style={styles.input} 
        placeholder="Email" 
        value={email} 
        onChangeText={setEmail} 
        autoCapitalize="none" // Không tự động viết hoa chữ cái đầu
      />
      <TextInput 
        style={styles.input} 
        placeholder="Password" 
        secureTextEntry 
        value={password} 
        onChangeText={setPassword} 
      />
      <Button title="Đăng nhập" onPress={handleSubmit} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 15, borderRadius: 5 }
});

export default LoginScreen;