import AsyncStorage from '@react-native-async-storage/async-storage';
import notificationService from './notificationService';

class InvitationService {
  async sendGroupInvitation(fromUserId, toUserId, groupId, groupName) {
    try {
      // Bugün kaç davet gönderilmiş kontrol et
      const todayInvites = await this.getTodayInvitationCount(fromUserId, toUserId);
      
      if (todayInvites >= 3) {
        return { 
          success: false, 
          message: 'Bu kullanıcıya bugün en fazla 3 davet gönderebilirsiniz' 
        };
      }
      
      const invitations = await this.getInvitations(toUserId);
      
      invitations.push({
        id: `inv-${Date.now()}`,
        fromUserId,
        toUserId,
        groupId,
        groupName,
        status: 'pending',
        createdAt: Date.now()
      });
      
      await AsyncStorage.setItem(`invitations_${toUserId}`, JSON.stringify(invitations));
      
      // Bildirim gönder
      await notificationService.sendImmediateNotification(
        '📨 Grup Daveti',
        `${groupName} grubuna davet edildiniz!`
      );
      
      return { success: true, message: 'Davet gönderildi' };
    } catch (error) {
      console.error('Davet gönderilemedi:', error);
      return { success: false, message: 'Bir hata oluştu' };
    }
  }

  async getTodayInvitationCount(fromUserId, toUserId) {
    try {
      const invitations = await this.getInvitations(toUserId);
      const today = new Date().setHours(0, 0, 0, 0);
      
      const todayInvites = invitations.filter(inv => 
        inv.fromUserId === fromUserId && 
        new Date(inv.createdAt).setHours(0, 0, 0, 0) === today
      );
      
      return todayInvites.length;
    } catch (error) {
      console.error('Davet sayısı alınamadı:', error);
      return 0;
    }
  }

  async acceptInvitation(invitationId, userId) {
    try {
      const invitations = await this.getInvitations(userId);
      const invitation = invitations.find(inv => inv.id === invitationId);
      
      if (!invitation) {
        return { success: false, message: 'Davet bulunamadı' };
      }
      
      invitation.status = 'accepted';
      await AsyncStorage.setItem(`invitations_${userId}`, JSON.stringify(invitations));
      
      return { 
        success: true, 
        message: 'Davet kabul edildi',
        groupId: invitation.groupId 
      };
    } catch (error) {
      console.error('Davet kabul edilemedi:', error);
      return { success: false, message: 'Bir hata oluştu' };
    }
  }

  async rejectInvitation(invitationId, userId) {
    try {
      const invitations = await this.getInvitations(userId);
      const filtered = invitations.filter(inv => inv.id !== invitationId);
      await AsyncStorage.setItem(`invitations_${userId}`, JSON.stringify(filtered));
      
      return { success: true, message: 'Davet reddedildi' };
    } catch (error) {
      console.error('Davet reddedilemedi:', error);
      return { success: false, message: 'Bir hata oluştu' };
    }
  }

  async getInvitations(userId) {
    try {
      const data = await AsyncStorage.getItem(`invitations_${userId}`);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Davetler yüklenemedi:', error);
      return [];
    }
  }

  async getPendingInvitations(userId) {
    const invitations = await this.getInvitations(userId);
    return invitations.filter(inv => inv.status === 'pending');
  }
}

export default new InvitationService();
