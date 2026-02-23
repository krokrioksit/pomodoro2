import io from 'socket.io-client';
import { SERVER_URL } from '../config/config';

class GroupService {
  constructor() {
    this.socket = null;
    this.currentGroup = null;
  }

  // Sunucuya bağlan
  connect(serverUrl = SERVER_URL) {
    this.socket = io(serverUrl, {
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: 5
    });
    
    this.socket.on('connect', () => {
      console.log('Sunucuya bağlandı');
    });
    
    this.socket.on('connect_error', (error) => {
      console.error('Bağlantı hatası:', error);
    });
    
    this.socket.on('groupUpdate', (data) => {
      console.log('Grup güncellendi:', data);
    });
  }

  // Gruba katıl
  joinGroup(groupId, userId, userName) {
    if (this.socket) {
      this.socket.emit('joinGroup', { groupId, userId, userName });
      this.currentGroup = groupId;
    }
  }

  // Gruptan ayrıl
  leaveGroup() {
    if (this.socket && this.currentGroup) {
      this.socket.emit('leaveGroup', { groupId: this.currentGroup });
      this.currentGroup = null;
    }
  }

  // Pomodoro durumunu paylaş
  shareStatus(status) {
    if (this.socket && this.currentGroup) {
      this.socket.emit('statusUpdate', {
        groupId: this.currentGroup,
        status
      });
    }
  }

  // Grup üyelerini dinle
  onGroupMembers(callback) {
    if (this.socket) {
      this.socket.on('groupMembers', callback);
    }
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
    }
  }
}

export default new GroupService();
