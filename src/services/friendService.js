import AsyncStorage from '@react-native-async-storage/async-storage';

class FriendService {
  async sendFriendRequest(fromUserId, toUserId) {
    try {
      const requests = await this.getFriendRequests(toUserId);
      
      // Zaten arkadaş mı?
      const friends = await this.getFriends(fromUserId);
      if (friends.some(f => f.friendId === toUserId)) {
        return { success: false, message: 'Zaten arkadaşsınız' };
      }
      
      // Zaten istek gönderilmiş mi?
      if (requests.some(r => r.fromUserId === fromUserId && r.status === 'pending')) {
        return { success: false, message: 'Zaten istek gönderilmiş' };
      }
      
      requests.push({
        id: `req-${Date.now()}`,
        fromUserId,
        toUserId,
        status: 'pending',
        createdAt: Date.now()
      });
      
      await AsyncStorage.setItem(`friendRequests_${toUserId}`, JSON.stringify(requests));
      return { success: true, message: 'Arkadaşlık isteği gönderildi' };
    } catch (error) {
      console.error('Arkadaşlık isteği gönderilemedi:', error);
      return { success: false, message: 'Bir hata oluştu' };
    }
  }

  async acceptFriendRequest(requestId, userId) {
    try {
      const requests = await this.getFriendRequests(userId);
      const request = requests.find(r => r.id === requestId);
      
      if (!request) {
        return { success: false, message: 'İstek bulunamadı' };
      }
      
      // İsteği kabul et
      request.status = 'accepted';
      await AsyncStorage.setItem(`friendRequests_${userId}`, JSON.stringify(requests));
      
      // Her iki kullanıcının arkadaş listesine ekle
      await this.addFriend(request.fromUserId, request.toUserId);
      await this.addFriend(request.toUserId, request.fromUserId);
      
      return { success: true, message: 'Arkadaşlık isteği kabul edildi' };
    } catch (error) {
      console.error('İstek kabul edilemedi:', error);
      return { success: false, message: 'Bir hata oluştu' };
    }
  }

  async rejectFriendRequest(requestId, userId) {
    try {
      const requests = await this.getFriendRequests(userId);
      const filtered = requests.filter(r => r.id !== requestId);
      await AsyncStorage.setItem(`friendRequests_${userId}`, JSON.stringify(filtered));
      return { success: true, message: 'İstek reddedildi' };
    } catch (error) {
      console.error('İstek reddedilemedi:', error);
      return { success: false, message: 'Bir hata oluştu' };
    }
  }

  async addFriend(userId, friendId) {
    try {
      const friends = await this.getFriends(userId);
      
      if (!friends.some(f => f.friendId === friendId)) {
        friends.push({
          friendId,
          addedAt: Date.now()
        });
        await AsyncStorage.setItem(`friends_${userId}`, JSON.stringify(friends));
      }
    } catch (error) {
      console.error('Arkadaş eklenemedi:', error);
    }
  }

  async removeFriend(userId, friendId) {
    try {
      const friends = await this.getFriends(userId);
      const filtered = friends.filter(f => f.friendId !== friendId);
      await AsyncStorage.setItem(`friends_${userId}`, JSON.stringify(filtered));
      
      // Diğer kullanıcının listesinden de sil
      const otherFriends = await this.getFriends(friendId);
      const otherFiltered = otherFriends.filter(f => f.friendId !== userId);
      await AsyncStorage.setItem(`friends_${friendId}`, JSON.stringify(otherFiltered));
      
      return { success: true, message: 'Arkadaş silindi' };
    } catch (error) {
      console.error('Arkadaş silinemedi:', error);
      return { success: false, message: 'Bir hata oluştu' };
    }
  }

  async getFriends(userId) {
    try {
      const data = await AsyncStorage.getItem(`friends_${userId}`);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Arkadaşlar yüklenemedi:', error);
      return [];
    }
  }

  async getFriendRequests(userId) {
    try {
      const data = await AsyncStorage.getItem(`friendRequests_${userId}`);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('İstekler yüklenemedi:', error);
      return [];
    }
  }

  async getPendingRequests(userId) {
    const requests = await this.getFriendRequests(userId);
    return requests.filter(r => r.status === 'pending');
  }
}

export default new FriendService();
