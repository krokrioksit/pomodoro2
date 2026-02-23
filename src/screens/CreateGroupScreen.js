import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import groupDataService from '../services/groupDataService';
import authService from '../services/authService';

export default function CreateGroupScreen({ navigation }) {
  const [groupName, setGroupName] = useState('');
  const [description, setDescription] = useState('');
  const [maxMembers, setMaxMembers] = useState('10');

  const handleCreateGroup = async () => {
    console.log('Grup oluşturma başladı');
    
    if (!groupName.trim()) {
      alert('Hata: Lütfen grup adı girin');
      return;
    }

    const user = await authService.getCurrentUser();
    console.log('Mevcut kullanıcı:', user);
    
    if (!user) {
      alert('Hata: Önce giriş yapmalısınız');
      return;
    }

    const newGroup = {
      id: `group-${Date.now()}`,
      name: groupName,
      description: description || 'Açıklama yok',
      maxMembers: parseInt(maxMembers) || 10,
      createdBy: user.id,
      creatorName: user.username,
      createdAt: Date.now(),
      members: 0
    };

    console.log('Yeni grup:', newGroup);
    
    const success = await groupDataService.createGroup(newGroup);
    console.log('Grup oluşturma sonucu:', success);
    
    if (success) {
      alert('Başarılı: Grup oluşturuldu!');
      navigation.goBack();
    } else {
      alert('Hata: Grup oluşturulamadı');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Yeni Grup Oluştur</Text>

      <TextInput
        style={styles.input}
        placeholder="Grup Adı"
        placeholderTextColor="#888"
        value={groupName}
        onChangeText={setGroupName}
      />

      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Açıklama (opsiyonel)"
        placeholderTextColor="#888"
        value={description}
        onChangeText={setDescription}
        multiline
        numberOfLines={4}
      />

      <TextInput
        style={styles.input}
        placeholder="Maksimum Üye Sayısı"
        placeholderTextColor="#888"
        value={maxMembers}
        onChangeText={setMaxMembers}
        keyboardType="numeric"
      />

      <TouchableOpacity style={styles.createButton} onPress={handleCreateGroup}>
        <Text style={styles.createButtonText}>Grup Oluştur</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.cancelButton} 
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.cancelButtonText}>İptal</Text>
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
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 30,
  },
  input: {
    backgroundColor: '#16213e',
    color: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    fontSize: 16,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  createButton: {
    backgroundColor: '#e94560',
    padding: 18,
    borderRadius: 10,
    marginTop: 20,
  },
  createButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  cancelButton: {
    backgroundColor: '#16213e',
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
  },
  cancelButtonText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
  },
});
