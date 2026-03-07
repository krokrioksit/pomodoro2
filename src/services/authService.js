import AsyncStorage from '@react-native-async-storage/async-storage';
import apiService from './apiService';

class AuthService {
  constructor() {
    this.currentUser = null;
  }

  async register(email, password, username, kvkkAccepted = true) {
    try {
      const response = await apiService.register(email, password, username, kvkkAccepted);
      
      if (response.success) {
        await apiService.setToken(response.token);
        this.currentUser = response.user;
        await AsyncStorage.setItem('currentUser', JSON.stringify(response.user));
        return { success: true, user: response.user };
      }
      
      return { success: false, message: response.message || 'Kayıt başarısız' };
    } catch (error) {
      console.error('Kayıt hatası:', error);
      return { success: false, message: error.message || 'Sunucu bağlantı hatası' };
    }
  }

  async login(email, password) {
    try {
      const response = await apiService.login(email, password);
      
      if (response.success) {
        await apiService.setToken(response.token);
        this.currentUser = response.user;
        await AsyncStorage.setItem('currentUser', JSON.stringify(response.user));
        return { success: true, user: response.user };
      }
      
      return { success: false, message: response.message || 'Giriş başarısız' };
    } catch (error) {
      console.error('Giriş hatası:', error);
      return { success: false, message: error.message || 'Sunucu bağlantı hatası' };
    }
  }

  async logout() {
    try {
      await apiService.clearToken();
      await AsyncStorage.removeItem('currentUser');
      this.currentUser = null;
    } catch (error) {
      console.error('Çıkış hatası:', error);
    }
  }

  async getCurrentUser() {
    try {
      if (this.currentUser) return this.currentUser;
      
      const userData = await AsyncStorage.getItem('currentUser');
      if (userData) {
        this.currentUser = JSON.parse(userData);
        return this.currentUser;
      }
      
      return null;
    } catch (error) {
      console.error('Kullanıcı bilgisi alınamadı:', error);
      return null;
    }
  }

  async getAllUsers() {
    try {
      const response = await apiService.getAllUsers();
      return response.success ? response.users : [];
    } catch (error) {
      console.error('Kullanıcılar yüklenemedi:', error);
      return [];
    }
  }

  async updateUserBio(userId, bio) {
    try {
      const response = await apiService.updateProfile(userId, bio);
      
      if (response.success) {
        if (this.currentUser && this.currentUser.id === userId) {
          this.currentUser.bio = bio;
          await AsyncStorage.setItem('currentUser', JSON.stringify(this.currentUser));
        }
        return true;
      }
      
      return false;
    } catch (error) {
      console.error('Bio güncellenemedi:', error);
      return false;
    }
  }
}

export default new AuthService();
