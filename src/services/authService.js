import AsyncStorage from '@react-native-async-storage/async-storage';

class AuthService {
  constructor() {
    this.currentUser = null;
  }

  async register(email, password, username) {
    try {
      const users = await this.getAllUsers();
      
      if (users.find(u => u.email === email)) {
        return null;
      }

      const newUser = {
        id: Date.now().toString(),
        email,
        password,
        username,
        createdAt: Date.now()
      };

      users.push(newUser);
      await AsyncStorage.setItem('users', JSON.stringify(users));
      await AsyncStorage.setItem('currentUser', JSON.stringify(newUser));
      this.currentUser = newUser;
      
      return newUser;
    } catch (error) {
      console.error('Kayıt hatası:', error);
      return null;
    }
  }

  async login(email, password) {
    try {
      const users = await this.getAllUsers();
      const user = users.find(u => u.email === email && u.password === password);
      
      if (user) {
        await AsyncStorage.setItem('currentUser', JSON.stringify(user));
        this.currentUser = user;
        return user;
      }
      
      return null;
    } catch (error) {
      console.error('Giriş hatası:', error);
      return null;
    }
  }

  async logout() {
    try {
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
      const usersData = await AsyncStorage.getItem('users');
      return usersData ? JSON.parse(usersData) : [];
    } catch (error) {
      console.error('Kullanıcılar yüklenemedi:', error);
      return [];
    }
  }

  async updateUserBio(userId, bio) {
    try {
      const users = await this.getAllUsers();
      const userIndex = users.findIndex(u => u.id === userId);
      
      if (userIndex !== -1) {
        users[userIndex].bio = bio;
        await AsyncStorage.setItem('users', JSON.stringify(users));
        
        // Mevcut kullanıcıyı da güncelle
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
