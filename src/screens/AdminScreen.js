import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function AdminScreen({ navigation }) {
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [users, setUsers] = useState([]);
  const [groups, setGroups] = useState([]);
  const [pomodoroHistory, setPomodoroHistory] = useState([]);
  const [selectedTab, setSelectedTab] = useState('users');
  const [selectedItems, setSelectedItems] = useState(new Set());
  const [selectionMode, setSelectionMode] = useState(false);

  const ADMIN_PASSWORD = 'admin123'; // Şifreyi değiştirebilirsiniz

  const handleLogin = () => {
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      loadAllData();
    } else {
      alert('Hatalı şifre!');
    }
  };

  const loadAllData = async () => {
    try {
      // Kullanıcıları yükle
      const usersData = await AsyncStorage.getItem('users');
      setUsers(usersData ? JSON.parse(usersData) : []);

      // Grupları yükle
      const groupsData = await AsyncStorage.getItem('groups');
      setGroups(groupsData ? JSON.parse(groupsData) : []);

      // Pomodoro geçmişini yükle
      const historyData = await AsyncStorage.getItem('pomodoroHistory');
      setPomodoroHistory(historyData ? JSON.parse(historyData) : []);
    } catch (error) {
      console.error('Veriler yüklenemedi:', error);
    }
  };

  const clearAllData = async () => {
    const confirmed = window.confirm('TÜM VERİLERİ SİLMEK İSTEDİĞİNİZE EMİN MİSİNİZ? Bu işlem geri alınamaz!');
    if (confirmed) {
      try {
        await AsyncStorage.clear();
        alert('Tüm veriler silindi!');
        setUsers([]);
        setGroups([]);
        setPomodoroHistory([]);
      } catch (error) {
        console.error('Veriler silinemedi:', error);
        alert('Hata: Veriler silinemedi');
      }
    }
  };

  const toggleSelection = (id) => {
    const newSelected = new Set(selectedItems);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedItems(newSelected);
  };

  const toggleSelectionMode = () => {
    setSelectionMode(!selectionMode);
    setSelectedItems(new Set());
  };

  const deleteSelectedItems = async () => {
    if (selectedItems.size === 0) {
      alert('Silinecek öğe seçilmedi!');
      return;
    }

    const confirmed = window.confirm(`${selectedItems.size} öğeyi silmek istediğinize emin misiniz?`);
    if (!confirmed) return;

    try {
      if (selectedTab === 'users') {
        const filteredUsers = users.filter(user => !selectedItems.has(user.id));
        await AsyncStorage.setItem('users', JSON.stringify(filteredUsers));
        setUsers(filteredUsers);
      } else if (selectedTab === 'groups') {
        const filteredGroups = groups.filter(group => !selectedItems.has(group.id));
        await AsyncStorage.setItem('groups', JSON.stringify(filteredGroups));
        setGroups(filteredGroups);
      } else if (selectedTab === 'history') {
        const filteredHistory = pomodoroHistory.filter((item, index) => !selectedItems.has(index));
        await AsyncStorage.setItem('pomodoroHistory', JSON.stringify(filteredHistory));
        setPomodoroHistory(filteredHistory);
      }

      setSelectedItems(new Set());
      setSelectionMode(false);
      alert(`${selectedItems.size} öğe silindi!`);
    } catch (error) {
      console.error('Seçili öğeler silinemedi:', error);
      alert('Hata: Seçili öğeler silinemedi');
    }
  };

  const exportData = async () => {
    try {
      const allData = {
        users,
        groups,
        pomodoroHistory,
        exportDate: new Date().toISOString()
      };
      
      const dataStr = JSON.stringify(allData, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `pomodoro-data-${Date.now()}.json`;
      link.click();
      
      alert('Veriler indirildi!');
    } catch (error) {
      console.error('Export hatası:', error);
      alert('Hata: Veriler indirilemedi');
    }
  };

  if (!isAuthenticated) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>🔐 Admin Paneli</Text>
        <TextInput
          style={styles.input}
          placeholder="Admin Şifresi"
          placeholderTextColor="#888"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
        <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
          <Text style={styles.loginBtnText}>Giriş Yap</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backBtnText}>Geri Dön</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📊 Admin Paneli</Text>

      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, selectedTab === 'users' && styles.activeTab]}
          onPress={() => {
            setSelectedTab('users');
            setSelectionMode(false);
            setSelectedItems(new Set());
          }}
        >
          <Text style={styles.tabText}>Kullanıcılar ({users.length})</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, selectedTab === 'groups' && styles.activeTab]}
          onPress={() => {
            setSelectedTab('groups');
            setSelectionMode(false);
            setSelectedItems(new Set());
          }}
        >
          <Text style={styles.tabText}>Gruplar ({groups.length})</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, selectedTab === 'history' && styles.activeTab]}
          onPress={() => {
            setSelectedTab('history');
            setSelectionMode(false);
            setSelectedItems(new Set());
          }}
        >
          <Text style={styles.tabText}>Geçmiş ({pomodoroHistory.length})</Text>
        </TouchableOpacity>
      </View>

      {/* Seçim Modu Kontrolleri */}
      <View style={styles.selectionControls}>
        <TouchableOpacity
          style={[styles.selectionBtn, selectionMode && styles.selectionBtnActive]}
          onPress={toggleSelectionMode}
        >
          <Text style={styles.selectionBtnText}>
            {selectionMode ? '❌ Seçimi İptal Et' : '✅ Seçim Modu'}
          </Text>
        </TouchableOpacity>
        
        {selectionMode && (
          <TouchableOpacity
            style={styles.deleteSelectedBtn}
            onPress={deleteSelectedItems}
          >
            <Text style={styles.deleteSelectedBtnText}>
              🗑️ Seçilenleri Sil ({selectedItems.size})
            </Text>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView style={styles.content}>
        {selectedTab === 'users' && (
          <View>
            {users.map((user, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.card,
                  selectionMode && selectedItems.has(user.id) && styles.selectedCard
                ]}
                onPress={() => selectionMode && toggleSelection(user.id)}
              >
                {selectionMode && (
                  <Text style={styles.selectionIndicator}>
                    {selectedItems.has(user.id) ? '✅' : '⬜'}
                  </Text>
                )}
                <Text style={styles.cardTitle}>👤 {user.username}</Text>
                <Text style={styles.cardText}>Email: {user.email}</Text>
                <Text style={styles.cardText}>ID: {user.id}</Text>
                <Text style={styles.cardText}>Bio: {user.bio || 'Yok'}</Text>
                <Text style={styles.cardText}>
                  Kayıt: {new Date(user.createdAt).toLocaleString('tr-TR')}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {selectedTab === 'groups' && (
          <View>
            {groups.map((group, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.card,
                  selectionMode && selectedItems.has(group.id) && styles.selectedCard
                ]}
                onPress={() => selectionMode && toggleSelection(group.id)}
              >
                {selectionMode && (
                  <Text style={styles.selectionIndicator}>
                    {selectedItems.has(group.id) ? '✅' : '⬜'}
                  </Text>
                )}
                <Text style={styles.cardTitle}>🏢 {group.name}</Text>
                <Text style={styles.cardText}>Açıklama: {group.description}</Text>
                <Text style={styles.cardText}>Üye Sayısı: {group.members}</Text>
                <Text style={styles.cardText}>Max Üye: {group.maxMembers}</Text>
                <Text style={styles.cardText}>Oluşturan: {group.creatorName}</Text>
                <Text style={styles.cardText}>
                  Oluşturulma: {new Date(group.createdAt).toLocaleString('tr-TR')}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {selectedTab === 'history' && (
          <View>
            {pomodoroHistory.slice(-50).reverse().map((item, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.card,
                  selectionMode && selectedItems.has(index) && styles.selectedCard
                ]}
                onPress={() => selectionMode && toggleSelection(index)}
              >
                {selectionMode && (
                  <Text style={styles.selectionIndicator}>
                    {selectedItems.has(index) ? '✅' : '⬜'}
                  </Text>
                )}
                <Text style={styles.cardTitle}>
                  🍅 {item.template} - {item.duration} dk
                </Text>
                <Text style={styles.cardText}>
                  Durum: {item.completed === false ? '❌ Kısmi' : '✅ Tamamlandı'}
                </Text>
                <Text style={styles.cardText}>
                  Tarih: {new Date(item.timestamp).toLocaleString('tr-TR')}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.refreshBtn} onPress={loadAllData}>
          <Text style={styles.refreshBtnText}>🔄 Yenile</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.exportBtn} onPress={exportData}>
          <Text style={styles.exportBtnText}>💾 Dışa Aktar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.clearBtn} onPress={clearAllData}>
          <Text style={styles.clearBtnText}>🗑️ Tümünü Sil</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#16213e',
    color: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    fontSize: 16,
  },
  loginBtn: {
    backgroundColor: '#e94560',
    padding: 18,
    borderRadius: 10,
    marginBottom: 10,
  },
  loginBtnText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  backBtn: {
    backgroundColor: '#16213e',
    padding: 15,
    borderRadius: 10,
  },
  backBtnText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
  },
  tabs: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  tab: {
    flex: 1,
    padding: 12,
    backgroundColor: '#16213e',
    marginHorizontal: 5,
    borderRadius: 10,
  },
  activeTab: {
    backgroundColor: '#e94560',
  },
  tabText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 12,
  },
  content: {
    flex: 1,
  },
  card: {
    backgroundColor: '#16213e',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#e94560',
    marginBottom: 10,
  },
  cardText: {
    fontSize: 14,
    color: '#aaa',
    marginBottom: 5,
  },
  actions: {
    flexDirection: 'row',
    marginTop: 20,
  },
  refreshBtn: {
    flex: 1,
    backgroundColor: '#0f3460',
    padding: 15,
    borderRadius: 10,
    marginRight: 5,
  },
  refreshBtnText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 14,
  },
  exportBtn: {
    flex: 1,
    backgroundColor: '#4ade80',
    padding: 15,
    borderRadius: 10,
    marginHorizontal: 5,
  },
  exportBtnText: {
    color: '#000',
    textAlign: 'center',
    fontSize: 14,
    fontWeight: 'bold',
  },
  clearBtn: {
    flex: 1,
    backgroundColor: '#ef4444',
    padding: 15,
    borderRadius: 10,
    marginLeft: 5,
  },
  clearBtnText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 14,
  },
  selectionControls: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  selectionBtn: {
    flex: 1,
    backgroundColor: '#0f3460',
    padding: 12,
    borderRadius: 10,
    marginRight: 10,
  },
  selectionBtnActive: {
    backgroundColor: '#e94560',
  },
  selectionBtnText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 12,
    fontWeight: 'bold',
  },
  deleteSelectedBtn: {
    flex: 1,
    backgroundColor: '#ef4444',
    padding: 12,
    borderRadius: 10,
  },
  deleteSelectedBtnText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 12,
    fontWeight: 'bold',
  },
  selectedCard: {
    borderColor: '#e94560',
    borderWidth: 2,
  },
  selectionIndicator: {
    position: 'absolute',
    top: 10,
    right: 10,
    fontSize: 20,
  },
});
