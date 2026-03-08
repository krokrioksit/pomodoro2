import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Modal } from 'react-native';
import authService from '../services/authService';
import { isValidEmail, isStrongPassword, isValidUsername } from '../utils/validation';
import { KVKK_TEXT } from '../constants/kvkkText';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [kvkkAccepted, setKvkkAccepted] = useState(false);
  const [showKvkkModal, setShowKvkkModal] = useState(false);

  const handleAuth = async () => {
    if (!email || !password) {
      alert('Hata: Lütfen tüm alanları doldurun');
      return;
    }

    // Email formatı kontrolü
    if (!isValidEmail(email)) {
      alert('Hata: Bu mail adresi yanlış. Lütfen geçerli bir email adresi girin.');
      return;
    }

    // Kayıt modundaki ek kontroller
    if (!isLogin) {
      // Kullanıcı adı kontrolü
      if (!username) {
        alert('Hata: Lütfen kullanıcı adı girin');
        return;
      }
      
      const usernameCheck = isValidUsername(username);
      if (!usernameCheck.valid) {
        alert('Hata: ' + usernameCheck.message);
        return;
      }
      
      // Şifre güvenlik kontrolü
      const passwordCheck = isStrongPassword(password);
      if (!passwordCheck.valid) {
        alert('Hata: ' + passwordCheck.message);
        return;
      }
      
      // KVKK onayı kontrolü
      if (!kvkkAccepted) {
        alert('Hata: Devam etmek için KVKK metnini okuyup onaylamalısınız');
        return;
      }
    }

    try {
      if (isLogin) {
        // Giriş
        const result = await authService.login(email, password);
        if (result.success) {
          navigation.replace('Home');
        } else {
          alert('Hata: ' + result.message);
        }
      } else {
        // Kayıt
        const result = await authService.register(email, password, username, kvkkAccepted);
        if (result.success) {
          alert('Başarılı: Hesap oluşturuldu!');
          navigation.replace('Home');
        } else {
          alert('Hata: ' + result.message);
        }
      }
    } catch (error) {
      alert('Hata: Sunucuya bağlanılamadı. İnternet bağlantınızı ve sunucu durumunu kontrol edin.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🍅 FocusFlow</Text>
      <Text style={styles.subtitle}>
        {isLogin ? 'Giriş Yap' : 'Hesap Oluştur'}
      </Text>

      {!isLogin && (
        <TextInput
          style={styles.input}
          placeholder="Kullanıcı Adı (3-20 karakter)"
          placeholderTextColor="#888"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
          maxLength={20}
        />
      )}

      <TextInput
        style={styles.input}
        placeholder={isLogin ? "Email" : "Email (örn: kullanici@example.com)"}
        placeholderTextColor="#888"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder={isLogin ? "Şifre" : "Şifre (en az 6 karakter)"}
        placeholderTextColor="#888"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity style={styles.button} onPress={handleAuth}>
        <Text style={styles.buttonText}>
          {isLogin ? 'Giriş Yap' : 'Hesap Oluştur'}
        </Text>
      </TouchableOpacity>

      {!isLogin && (
        <View style={styles.kvkkContainer}>
          <TouchableOpacity
            style={styles.checkboxContainer}
            onPress={() => setKvkkAccepted(!kvkkAccepted)}
          >
            <View style={[styles.checkbox, kvkkAccepted && styles.checkboxChecked]}>
              {kvkkAccepted && <Text style={styles.checkmark}>✓</Text>}
            </View>
            <Text style={styles.kvkkText}>
              <Text style={styles.kvkkLink} onPress={() => setShowKvkkModal(true)}>
                KVKK Aydınlatma Metni
              </Text>
              'ni okudum, kabul ediyorum
            </Text>
          </TouchableOpacity>
        </View>
      )}

      <TouchableOpacity onPress={() => {
        setIsLogin(!isLogin);
        setKvkkAccepted(false);
      }}>
        <Text style={styles.switchText}>
          {isLogin ? 'Hesabın yok mu? Kayıt ol' : 'Zaten hesabın var mı? Giriş yap'}
        </Text>
      </TouchableOpacity>

      <Modal
        visible={showKvkkModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowKvkkModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <ScrollView style={styles.modalScroll}>
              <Text style={styles.modalTitle}>KVKK Aydınlatma Metni</Text>
              <Text style={styles.modalText}>{KVKK_TEXT}</Text>
            </ScrollView>
            <TouchableOpacity
              style={styles.modalCloseButton}
              onPress={() => setShowKvkkModal(false)}
            >
              <Text style={styles.modalCloseButtonText}>Kapat</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#e94560',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 24,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 40,
  },
  input: {
    backgroundColor: '#16213e',
    color: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#e94560',
    padding: 18,
    borderRadius: 10,
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  switchText: {
    color: '#aaa',
    textAlign: 'center',
    marginTop: 20,
    fontSize: 14,
  },
  kvkkContainer: {
    marginTop: 15,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#e94560',
    borderRadius: 4,
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#e94560',
  },
  checkmark: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  kvkkText: {
    color: '#aaa',
    fontSize: 12,
    flex: 1,
  },
  kvkkLink: {
    color: '#e94560',
    textDecorationLine: 'underline',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#16213e',
    borderRadius: 15,
    padding: 20,
    width: '100%',
    maxHeight: '80%',
  },
  modalScroll: {
    maxHeight: 400,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#e94560',
    marginBottom: 15,
    textAlign: 'center',
  },
  modalText: {
    color: '#fff',
    fontSize: 12,
    lineHeight: 20,
  },
  modalCloseButton: {
    backgroundColor: '#e94560',
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
  },
  modalCloseButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
