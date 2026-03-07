import { SERVER_URL } from '../config/config';
import AsyncStorage from '@react-native-async-storage/async-storage';

class ApiService {
  constructor() {
    this.baseURL = SERVER_URL;
    this.token = null;
  }

  async getToken() {
    if (!this.token) {
      this.token = await AsyncStorage.getItem('authToken');
    }
    return this.token;
  }

  async setToken(token) {
    this.token = token;
    await AsyncStorage.setItem('authToken', token);
  }

  async clearToken() {
    this.token = null;
    await AsyncStorage.removeItem('authToken');
  }

  async request(endpoint, options = {}) {
    try {
      const token = await this.getToken();
      const headers = {
        'Content-Type': 'application/json',
        ...options.headers
      };

      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }

      const response = await fetch(`${this.baseURL}${endpoint}`, {
        ...options,
        headers
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Bir hata oluştu');
      }

      return data;
    } catch (error) {
      console.error('API isteği hatası:', error);
      throw error;
    }
  }

  // Auth endpoints
  async register(email, password, username, kvkkAccepted) {
    return this.request('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, username, kvkkAccepted })
    });
  }

  async login(email, password) {
    return this.request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
  }

  async updateProfile(userId, bio) {
    return this.request('/api/auth/profile', {
      method: 'PUT',
      body: JSON.stringify({ userId, bio })
    });
  }

  async searchUsers(query) {
    return this.request(`/api/auth/search?query=${encodeURIComponent(query)}`);
  }

  async getUser(userId) {
    return this.request(`/api/auth/user/${userId}`);
  }

  async getAllUsers() {
    return this.request('/api/auth/all');
  }

  // Pomodoro endpoints
  async savePomodoro(userId, template, duration, completed = true, partial = false) {
    return this.request('/api/pomodoro/save', {
      method: 'POST',
      body: JSON.stringify({ userId, template, duration, completed, partial })
    });
  }

  async getPomodoroHistory(userId) {
    return this.request(`/api/pomodoro/history/${userId}`);
  }

  async getStatistics(userId) {
    return this.request(`/api/pomodoro/statistics/${userId}`);
  }

  async getAllPomodoroHistory() {
    return this.request('/api/pomodoro/all');
  }

  // Group endpoints
  async createGroup(name, description, maxMembers, createdBy, creatorName) {
    return this.request('/api/groups/create', {
      method: 'POST',
      body: JSON.stringify({ name, description, maxMembers, createdBy, creatorName })
    });
  }

  async getAllGroups() {
    return this.request('/api/groups/all');
  }

  async getGroup(groupId) {
    return this.request(`/api/groups/${groupId}`);
  }

  async joinGroup(userId, groupId) {
    return this.request('/api/groups/join', {
      method: 'POST',
      body: JSON.stringify({ userId, groupId })
    });
  }

  async leaveGroup(userId, groupId) {
    return this.request('/api/groups/leave', {
      method: 'POST',
      body: JSON.stringify({ userId, groupId })
    });
  }

  async getUserGroups(userId) {
    return this.request(`/api/groups/user/${userId}`);
  }

  async getGroupMembers(groupId) {
    return this.request(`/api/groups/${groupId}/members`);
  }

  async deleteGroup(groupId) {
    return this.request(`/api/groups/${groupId}`, {
      method: 'DELETE'
    });
  }

  // Streak endpoints
  async updateStreak(userId) {
    return this.request('/api/streak/update', {
      method: 'POST',
      body: JSON.stringify({ userId })
    });
  }

  async getStreak(userId) {
    return this.request(`/api/streak/${userId}`);
  }

  // Friend endpoints
  async sendFriendRequest(fromUserId, toUserId) {
    return this.request('/api/friends/request', {
      method: 'POST',
      body: JSON.stringify({ fromUserId, toUserId })
    });
  }

  async acceptFriendRequest(userId, friendId) {
    return this.request('/api/friends/accept', {
      method: 'POST',
      body: JSON.stringify({ userId, friendId })
    });
  }

  async rejectFriendRequest(userId, friendId) {
    return this.request('/api/friends/reject', {
      method: 'POST',
      body: JSON.stringify({ userId, friendId })
    });
  }

  async getFriends(userId) {
    return this.request(`/api/friends/${userId}`);
  }

  async getFriendRequests(userId) {
    return this.request(`/api/friends/requests/${userId}`);
  }

  async removeFriend(userId, friendId) {
    return this.request(`/api/friends/${userId}/${friendId}`, {
      method: 'DELETE'
    });
  }

  // Invitation endpoints
  async sendGroupInvitation(fromUserId, toUserId, groupId, groupName) {
    return this.request('/api/invitations/send', {
      method: 'POST',
      body: JSON.stringify({ fromUserId, toUserId, groupId, groupName })
    });
  }

  async acceptInvitation(invitationId, userId) {
    return this.request('/api/invitations/accept', {
      method: 'POST',
      body: JSON.stringify({ invitationId, userId })
    });
  }

  async rejectInvitation(invitationId) {
    return this.request('/api/invitations/reject', {
      method: 'POST',
      body: JSON.stringify({ invitationId })
    });
  }

  async getInvitations(userId) {
    return this.request(`/api/invitations/${userId}`);
  }

  // Settings endpoints
  async getSettings(userId) {
    return this.request(`/api/settings/${userId}`);
  }

  async updateSettings(userId, settings) {
    return this.request(`/api/settings/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(settings)
    });
  }

  // Feedback endpoints
  async sendFeedback(feedbackData) {
    return this.request('/api/feedback/send', {
      method: 'POST',
      body: JSON.stringify(feedbackData)
    });
  }

  async getAllFeedbacks() {
    return this.request('/api/feedback/all');
  }
}

export default new ApiService();
