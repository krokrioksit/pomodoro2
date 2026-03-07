import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, Alert } from 'react-native';
import apiService from '../services/apiService';

export default function FeedbackScreen() {
  const [feedback, setFeedback] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmitFeedback = async () => {
    if (!feedback.trim()) {
      Alert.alert('Uyarı', 'Lütfen geri bildirim yazınız');
      return;
    }

    if (!email.trim()) {
      Alert.alert('Uyarı', 'Lütfen e-posta adresinizi giriniz');
      return;
    }

    setLoading(true);
    try {
      const response = await apiService.sendFeedback({
        email,
        message: feedback,
        timestamp: new Date().toISOString()
      });

      if (response.success) {
        Alert.alert(
          '✅ Başarılı',
          response.message || 'Geri bildiriminiz gönderildi. Teşekkür ederiz!',
          [
            {
              text: 'Tamam',
              onPress: () => {
                setFeedback('');
                setEmail('');
              }
            }
          ]
        );
      } else {
        Alert.alert(
          '❌ Hata',
          response.message || 'Geri bildirim gönderilemedi. Lütfen daha sonra tekrar deneyin.'
        );
      }
    } catch (error) {
      console.error('Geri bildirim gönderme hatası:', error);
      Alert.alert(
        '❌ Hata',
        'Geri bildirim gönderilirken hata oluştu. Lütfen internet bağlantınızı kontrol edin.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Geri Bildirim Gönder</Text>
        <Text style={styles.description}>
          FocusFlow uygulamasını nasıl geliştirelebiliriz? Görüşlerinizi bizimle paylaşın.
        </Text>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>E-posta Adresiniz</Text>
          <TextInput
            style={styles.input}
            placeholder="ornek@email.com"
            placeholderTextColor="#888"
            value={email}
            onChangeText={setEmail}
            editable={!loading}
            keyboardType="email-address"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Geri Bildiriminiz</Text>
          <TextInput
            style={[styles.input, styles.feedbackInput]}
            placeholder="Burada sizin fikriniz önemli... (En az 10 karakter)"
            placeholderTextColor="#888"
            value={feedback}
            onChangeText={setFeedback}
            multiline
            numberOfLines={6}
            editable={!loading}
            textAlignVertical="top"
          />
          <Text style={styles.charCount}>
            {feedback.length} / 1000 karakter
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={handleSubmitFeedback}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? 'Gönderiliyor...' : 'Geri Bildirimi Gönder'}
          </Text>
        </TouchableOpacity>

        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>💡 Bilgi</Text>
          <Text style={styles.infoText}>
            Hataları bildirirken lütfen şunları içerin:
          </Text>
          <Text style={styles.infoItem}>• Hangi ekranda hata oluştu</Text>
          <Text style={styles.infoItem}>• Hata mesajı nedir</Text>
          <Text style={styles.infoItem}>• Tekrar adımları nelerdir</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f3460',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  description: {
    fontSize: 14,
    color: '#aaa',
    marginBottom: 30,
    lineHeight: 20,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#16213e',
    borderColor: '#e94560',
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    color: '#fff',
    fontSize: 14,
  },
  feedbackInput: {
    paddingTop: 12,
    minHeight: 120,
  },
  charCount: {
    fontSize: 12,
    color: '#888',
    marginTop: 5,
    textAlign: 'right',
  },
  button: {
    backgroundColor: '#e94560',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  infoBox: {
    backgroundColor: '#16213e',
    borderRadius: 8,
    padding: 15,
    borderLeftColor: '#e94560',
    borderLeftWidth: 4,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 13,
    color: '#aaa',
    marginBottom: 8,
  },
  infoItem: {
    fontSize: 13,
    color: '#aaa',
    marginLeft: 5,
    marginBottom: 4,
  },
});
