import AsyncStorage from '@react-native-async-storage/async-storage';

class GroupDataService {
  async joinGroup(userId, groupId) {
    try {
      const memberships = await this.getUserGroupMemberships(userId);
      
      // Kullanıcı zaten bu grupta mı?
      if (memberships.some(m => m.groupId === groupId)) {
        return { success: false, message: 'Zaten bu gruptasınız' };
      }
      
      // Kullanıcı 5 gruptan fazlasında mı?
      if (memberships.length >= 5) {
        return { success: false, message: 'En fazla 5 grupta bulunabilirsiniz' };
      }
      
      // Gruba katıl
      memberships.push({
        groupId,
        joinedAt: Date.now()
      });
      
      await AsyncStorage.setItem(`groupMemberships_${userId}`, JSON.stringify(memberships));
      
      // Grup üye sayısını artır
      await this.incrementMemberCount(groupId);
      
      return { success: true, message: 'Gruba katıldınız' };
    } catch (error) {
      console.error('Gruba katılınamadı:', error);
      return { success: false, message: 'Bir hata oluştu' };
    }
  }

  async leaveGroup(userId, groupId) {
    try {
      const memberships = await this.getUserGroupMemberships(userId);
      const filtered = memberships.filter(m => m.groupId !== groupId);
      
      await AsyncStorage.setItem(`groupMemberships_${userId}`, JSON.stringify(filtered));
      
      // Grup üye sayısını azalt
      await this.decrementMemberCount(groupId);
      
      return { success: true, message: 'Gruptan ayrıldınız' };
    } catch (error) {
      console.error('Gruptan ayrılınamadı:', error);
      return { success: false, message: 'Bir hata oluştu' };
    }
  }

  async getUserGroupMemberships(userId) {
    try {
      const data = await AsyncStorage.getItem(`groupMemberships_${userId}`);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Grup üyelikleri yüklenemedi:', error);
      return [];
    }
  }

  async getGroupMembers(groupId) {
    try {
      // Tüm kullanıcıların grup üyeliklerini kontrol et
      const allUsers = await AsyncStorage.getItem('users');
      const users = allUsers ? JSON.parse(allUsers) : [];
      
      const members = [];
      for (const user of users) {
        const memberships = await this.getUserGroupMemberships(user.id);
        if (memberships.some(m => m.groupId === groupId)) {
          members.push({
            userId: user.id,
            username: user.username,
            joinedAt: memberships.find(m => m.groupId === groupId)?.joinedAt
          });
        }
      }
      
      return members;
    } catch (error) {
      console.error('Grup üyeleri yüklenemedi:', error);
      return [];
    }
  }

  async createGroup(groupData) {
    try {
      console.log('createGroup çağrıldı:', groupData);
      const groups = await this.getAllGroups();
      console.log('Mevcut gruplar:', groups);
      groups.push(groupData);
      await AsyncStorage.setItem('groups', JSON.stringify(groups));
      console.log('Grup kaydedildi, yeni toplam:', groups.length);
      return true;
    } catch (error) {
      console.error('Grup oluşturulamadı:', error);
      return false;
    }
  }

  async getAllGroups() {
    try {
      const groupsData = await AsyncStorage.getItem('groups');
      return groupsData ? JSON.parse(groupsData) : [];
    } catch (error) {
      console.error('Gruplar yüklenemedi:', error);
      return [];
    }
  }

  async getGroupById(groupId) {
    try {
      const groups = await this.getAllGroups();
      return groups.find(g => g.id === groupId);
    } catch (error) {
      console.error('Grup bulunamadı:', error);
      return null;
    }
  }

  async updateGroup(groupId, updates) {
    try {
      const groups = await this.getAllGroups();
      const index = groups.findIndex(g => g.id === groupId);
      
      if (index !== -1) {
        groups[index] = { ...groups[index], ...updates };
        await AsyncStorage.setItem('groups', JSON.stringify(groups));
        return true;
      }
      
      return false;
    } catch (error) {
      console.error('Grup güncellenemedi:', error);
      return false;
    }
  }

  async deleteGroup(groupId) {
    try {
      const groups = await this.getAllGroups();
      const filtered = groups.filter(g => g.id !== groupId);
      await AsyncStorage.setItem('groups', JSON.stringify(filtered));
      return true;
    } catch (error) {
      console.error('Grup silinemedi:', error);
      return false;
    }
  }

  async incrementMemberCount(groupId) {
    try {
      const group = await this.getGroupById(groupId);
      if (group) {
        await this.updateGroup(groupId, { members: (group.members || 0) + 1 });
      }
    } catch (error) {
      console.error('Üye sayısı artırılamadı:', error);
    }
  }

  async decrementMemberCount(groupId) {
    try {
      const group = await this.getGroupById(groupId);
      if (group && group.members > 0) {
        await this.updateGroup(groupId, { members: group.members - 1 });
      }
    } catch (error) {
      console.error('Üye sayısı azaltılamadı:', error);
    }
  }
}

export default new GroupDataService();
