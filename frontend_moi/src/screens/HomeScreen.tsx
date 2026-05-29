import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const HomeScreen = ({ navigation }: any) => {
  // Hàm xử lý Đăng xuất
  const handleLogout = async () => {
    await AsyncStorage.removeItem('authToken'); // Xóa token
    navigation.replace('Login'); // Quay về màn hình Login
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>🎉 Chào mừng bạn đến với Trang chủ! 🎉</Text>
      <Button title="Đăng xuất" onPress={handleLogout} color="red" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { fontSize: 18, marginBottom: 20, fontWeight: 'bold' },
});

export default HomeScreen;