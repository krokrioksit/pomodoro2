import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SettingsScreen() {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [vibrationEnabled, setVibrationEnabled] = useState(true);
  const [autoLockEnabled, setAutoLockEnabled] = useState(true);
  const [timeFormat, setTimeFormat] = useState('minutes'); // 'seconds', 'minutes', 'hours'

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const savedTimeFormat = await AsyncStorage.getItem('timeFormat');
      if (savedTimeFormat) {
        setTimeFormat(savedTimeFormat);
      }
      
      const savedSound = await AsyncStorage.getItem('soundEnabled');
      if (savedSound !== null) {
        setSoundEnabled(JSON.parse(savedSound));
      }
      
      const savedVibration = await AsyncStorage.getItem('vibrationEnabled');
      if (savedVibration !== null) {
        setVibrationEnabled(JSON.parse(savedVibration));
      }
      
      const savedAutoLock = await AsyncStorage.getItem('autoLockEnabled');
      if (savedAutoLock !== null) {
        setAutoLockEnabled(JSON.parse(savedAutoLock));
      }
    } catch (error) {
      console.error('Ayarlar yüklenemedi:', error);
    }
  };

  const saveSetting = async (key, value) => {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Ayar kaydedilemedi:', error);
    }
  };

  const saveTimeFormat = async (format) => {
    try {
      await AsyncStorage.setItem('timeFormat', format);
      setTimeFormat(format);
      alert('Zaman formatı güncellendi: ' + getFormatLabel(format));
    } catch (error) {
      console.error('Zaman formatı kaydedilemedi:', error);
    }
  };

  const getFormatLabel = (format) => {
    switch (format) {
      case 'seconds': return 'Saniye';
      case 'minutes': return 'Dakika';
      case 'hours': return 'Saat';
      default: return 'Dakika';
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ayarlar</Text>

      <View style={styles.settingRow}>
        <Text style={styles.settingLabel}>Ses Efektleri</Text>
        <Switch
          value={soundEnabled}
          onValueChange={(value) => {
            setSoundEnabled(value);
            saveSetting('soundEnabled', value);
          }}
          trackColor={{ false: '#767577', true: '#e94560' }}
        />
      </View>

      <View style={styles.settingRow}>
        <Text style={styles.settingLabel}>Titreşim</Text>
        <Switch
          value={vibrationEnabled}
          onValueChange={(value) => {
            setVibrationEnabled(value);
            saveSetting('vibrationEnabled', value);
          }}
          trackColor={{ false: '#767577', true: '#e94560' }}
        />
      </View>

      <View style={styles.settingRow}>
        <Text style={styles.settingLabel}>Otomatik Kilitleme</Text>
        <Switch
          value={autoLockEnabled}
          onValueChange={(value) => {
            setAutoLockEnabled(value);
            saveSetting('autoLockEnabled', value);
          }}
          trackColor={{ false: '#767577', true: '#e94560' }}
        />
      </View>

      <Text style={styles.sectionTitle}>⏱️ Zaman Gösterim Formatı</Text>
      <Text style={styles.sectionSubtitle}>İstatistiklerde sürelerin nasıl gösterileceğini seçin</Text>

      <TouchableOpacity
        style={[styles.formatButton, timeFormat === 'seconds' && styles.formatButtonActive]}
        onPress={() => saveTimeFormat('seconds')}
      >
        <Text style={[styles.formatButtonText, timeFormat === 'seconds' && styles.formatButtonTextActive]}>
          ⏱️ Saniye
        </Text>
        <Text style={styles.formatExample}>Örnek: 3600 saniye</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.formatButton, timeFormat === 'minutes' && styles.formatButtonActive]}
        onPress={() => saveTimeFormat('minutes')}
      >
        <Text style={[styles.formatButtonText, timeFormat === 'minutes' && styles.formatButtonTextActive]}>
          ⏰ Dakika
        </Text>
        <Text style={styles.formatExample}>Örnek: 60 dakika</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.formatButton, timeFormat === 'hours' && styles.formatButtonActive]}
        onPress={() => saveTimeFormat('hours')}
      >
        <Text style={[styles.formatButtonText, timeFormat === 'hours' && styles.formatButtonTextActive]}>
          🕐 Saat
        </Text>
        <Text style={styles.formatExample}>Örnek: 1.5 saat</Text>
      </TouchableOpacity>

      <Text style={styles.infoText}>
        Otomatik kilitleme: Pomodoro başladığında telefon kilitlenir ve 15 saniyeden fazla açık kalırsa oturum iptal edilir.
      </Text>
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
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#16213e',
    padding: 20,
    borderRadius: 10,
    marginBottom: 15,
  },
  settingLabel: {
    fontSize: 18,
    color: '#fff',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 30,
    marginBottom: 10,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#aaa',
    marginBottom: 15,
  },
  formatButton: {
    backgroundColor: '#16213e',
    padding: 20,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  formatButtonActive: {
    backgroundColor: '#e94560',
    borderColor: '#fff',
  },
  formatButtonText: {
    fontSize: 18,
    color: '#fff',
    marginBottom: 5,
  },
  formatButtonTextActive: {
    fontWeight: 'bold',
  },
  formatExample: {
    fontSize: 12,
    color: '#aaa',
  },
  infoText: {
    color: '#aaa',
    fontSize: 14,
    marginTop: 20,
    lineHeight: 20,
  },
});
