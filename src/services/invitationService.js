import apiService from './apiService';
import notificationService from './notificationService';

class InvitationService {
  async sendGroupInvitation(fromUserId, toUserId, groupId, groupName) {
    try {
      const response = await apiService.sendGroupInvitation(fromUserId, toUserId, groupId, groupName);
      
      if (response.success) {
        await notificationService.sendImmediateNotification(
          '📨 Grup Daveti',
          `${groupName} grubuna davet edildiniz!`
        );
      }
      
      return response;
    } catch (error) {
      console.error('Davet gönderilemedi:', error);
      return { success: false, message: 'Bir hata oluştu' };
    }
  }

  async acceptInvitation(invitationId, userId) {
    try {
      const response = await apiService.acceptInvitation(invitationId, userId);
      return response;
    } catch (error) {
      console.error('Davet kabul edilemedi:', error);
      return { success: false, message: 'Bir hata oluştu' };
    }
  }

  async rejectInvitation(invitationId) {
    try {
      const response = await apiService.rejectInvitation(invitationId);
      return response;
    } catch (error) {
      console.error('Davet reddedilemedi:', error);
      return { success: false, message: 'Bir hata oluştu' };
    }
  }

  async getInvitations(userId) {
    try {
      const response = await apiService.getInvitations(userId);
      return response.success ? response.invitations : [];
    } catch (error) {
      console.error('Davetler yüklenemedi:', error);
      return [];
    }
  }

  async getPendingInvitations(userId) {
    return this.getInvitations(userId);
  }
}

export default new InvitationService();
