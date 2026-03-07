import apiService from './apiService';

class FriendService {
  async sendFriendRequest(fromUserId, toUserId) {
    try {
      const response = await apiService.sendFriendRequest(fromUserId, toUserId);
      return response;
    } catch (error) {
      console.error('Arkadaşlık isteği gönderilemedi:', error);
      return { success: false, message: 'Bir hata oluştu' };
    }
  }

  async acceptFriendRequest(userId, friendId) {
    try {
      const response = await apiService.acceptFriendRequest(userId, friendId);
      return response;
    } catch (error) {
      console.error('İstek kabul edilemedi:', error);
      return { success: false, message: 'Bir hata oluştu' };
    }
  }

  async rejectFriendRequest(userId, friendId) {
    try {
      const response = await apiService.rejectFriendRequest(userId, friendId);
      return response;
    } catch (error) {
      console.error('İstek reddedilemedi:', error);
      return { success: false, message: 'Bir hata oluştu' };
    }
  }

  async removeFriend(userId, friendId) {
    try {
      const response = await apiService.removeFriend(userId, friendId);
      return response;
    } catch (error) {
      console.error('Arkadaş silinemedi:', error);
      return { success: false, message: 'Bir hata oluştu' };
    }
  }

  async getFriends(userId) {
    try {
      const response = await apiService.getFriends(userId);
      return response.success ? response.friends : [];
    } catch (error) {
      console.error('Arkadaşlar yüklenemedi:', error);
      return [];
    }
  }

  async getFriendRequests(userId) {
    try {
      const response = await apiService.getFriendRequests(userId);
      return response.success ? response.requests : [];
    } catch (error) {
      console.error('İstekler yüklenemedi:', error);
      return [];
    }
  }

  async getPendingRequests(userId) {
    return this.getFriendRequests(userId);
  }
}

export default new FriendService();
