import apiService from './apiService';

class GroupDataService {
  async joinGroup(userId, groupId) {
    try {
      const response = await apiService.joinGroup(userId, groupId);
      return response;
    } catch (error) {
      console.error('Gruba katılınamadı:', error);
      return { success: false, message: 'Bir hata oluştu' };
    }
  }

  async leaveGroup(userId, groupId) {
    try {
      const response = await apiService.leaveGroup(userId, groupId);
      return response;
    } catch (error) {
      console.error('Gruptan ayrılınamadı:', error);
      return { success: false, message: 'Bir hata oluştu' };
    }
  }

  async getUserGroupMemberships(userId) {
    try {
      const response = await apiService.getUserGroups(userId);
      return response.success ? response.groups : [];
    } catch (error) {
      console.error('Grup üyelikleri yüklenemedi:', error);
      return [];
    }
  }

  async getGroupMembers(groupId) {
    try {
      const response = await apiService.getGroupMembers(groupId);
      return response.success ? response.members : [];
    } catch (error) {
      console.error('Grup üyeleri yüklenemedi:', error);
      return [];
    }
  }

  async createGroup(groupData) {
    try {
      console.log('createGroup çağrıldı:', groupData);
      const response = await apiService.createGroup(
        groupData.name,
        groupData.description,
        groupData.maxMembers,
        groupData.createdBy,
        groupData.creatorName
      );
      console.log('Grup oluşturma yanıtı:', response);
      return response.success;
    } catch (error) {
      console.error('Grup oluşturulamadı:', error);
      return false;
    }
  }

  async getAllGroups() {
    try {
      const response = await apiService.getAllGroups();
      return response.success ? response.groups : [];
    } catch (error) {
      console.error('Gruplar yüklenemedi:', error);
      return [];
    }
  }

  async getGroupById(groupId) {
    try {
      const response = await apiService.getGroup(groupId);
      return response.success ? response.group : null;
    } catch (error) {
      console.error('Grup bulunamadı:', error);
      return null;
    }
  }

  async deleteGroup(groupId) {
    try {
      const response = await apiService.deleteGroup(groupId);
      return response.success;
    } catch (error) {
      console.error('Grup silinemedi:', error);
      return false;
    }
  }
}

export default new GroupDataService();
