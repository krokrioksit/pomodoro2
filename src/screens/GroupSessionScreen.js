import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import groupService from '../services/groupService';
import groupDataService from '../services/groupDataService';
import authService from '../services/authService';
import { POMODORO_TEMPLATES } from '../data/pomodoroTemplates';

export default function GroupSessionScreen({ route, navigation }) {
  const { group, userId, userName } = route.params;
  const [members, setMembers] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState(POMODORO_TEMPLATES[0]);

  useEffect(() => {
    loadGroupMembers();
    
    groupService.onGroupMembers((updatedMembers) => {
      setMembers(updatedMembers);
    });

    return () => {
      groupService.leaveGroup();
    };
  }, []);

  const loadGroupMembers = async () => {
    const groupMembers = await groupDataService.getGroupMembers(group.id);
    setMembers(groupMembers);
  };

  const startPomodoro = () => {
    groupService.shareStatus({
      type: 'working',
      template: selectedTemplate.name,
      startTime: Date.now()
    });

    navigation.navigate('Timer', { 
      template: selectedTemplate,
      isGroupSession: true,
      groupId: group.id
    });
  };

  const handleLeaveGroup = async () => {
    // Web uyumlu onay
    const confirmed = window.confirm('Bu gruptan ayrılmak istediğinize emin misiniz?');
    
    if (confirmed) {
      const currentUser = await authService.getCurrentUser();
      if (currentUser) {
        const result = await groupDataService.leaveGroup(currentUser.id, group.id);
        
        if (result.success) {
          alert('Başarılı: ' + result.message);
          navigation.goBack();
        } else {
          alert('Hata: ' + result.message);
        }
      }
    }
  };

  const renderMember = ({ item }) => (
    <View style={styles.memberCard}>
      <Text style={styles.memberName}>{item.userName}</Text>
      <Text style={styles.memberStatus}>
        {item.status === 'working' ? '🍅 Çalışıyor' : 
         item.status === 'break' ? '☕ Molada' : '💤 Bekliyor'}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.groupName}>{group.name}</Text>
      
      <View style={styles.membersSection}>
        <Text style={styles.sectionTitle}>Grup Üyeleri ({members.length})</Text>
        <FlatList
          data={members}
          renderItem={renderMember}
          keyExtractor={(item, index) => index.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
        />
      </View>

      <View style={styles.templateSection}>
        <Text style={styles.sectionTitle}>Şablon Seç</Text>
        {POMODORO_TEMPLATES.map(template => (
          <TouchableOpacity
            key={template.id}
            style={[
              styles.templateBtn,
              selectedTemplate.id === template.id && styles.selectedTemplate
            ]}
            onPress={() => setSelectedTemplate(template)}
          >
            <Text style={styles.templateText}>{template.name}</Text>
            <Text style={styles.templateTime}>
              {template.workDuration} dk
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.startBtn} onPress={startPomodoro}>
        <Text style={styles.startBtnText}>Pomodoro Başlat</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.leaveBtn} onPress={handleLeaveGroup}>
        <Text style={styles.leaveBtnText}>Gruptan Ayrıl</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    padding: 20,
  },
  groupName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 20,
  },
  membersSection: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    color: '#fff',
    marginBottom: 15,
    fontWeight: 'bold',
  },
  memberCard: {
    backgroundColor: '#16213e',
    padding: 15,
    borderRadius: 10,
    marginRight: 10,
    minWidth: 120,
  },
  memberName: {
    color: '#fff',
    fontSize: 16,
    marginBottom: 5,
  },
  memberStatus: {
    color: '#e94560',
    fontSize: 14,
  },
  templateSection: {
    flex: 1,
  },
  templateBtn: {
    backgroundColor: '#16213e',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  selectedTemplate: {
    backgroundColor: '#e94560',
  },
  templateText: {
    color: '#fff',
    fontSize: 16,
  },
  templateTime: {
    color: '#fff',
    fontSize: 14,
  },
  startBtn: {
    backgroundColor: '#e94560',
    padding: 20,
    borderRadius: 10,
    marginTop: 20,
  },
  startBtnText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  leaveBtn: {
    backgroundColor: '#ef4444',
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },
  leaveBtnText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
  },
});
