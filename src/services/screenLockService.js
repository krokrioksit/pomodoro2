import { AppState } from 'react-native';
import * as ScreenOrientation from 'expo-screen-orientation';

class ScreenLockService {
  constructor() {
    this.isLocked = false;
    this.unlockTime = 0;
    this.maxUnlockDuration = 15000; // 15 saniye
    this.appStateSubscription = null;
    this.checkInterval = null;
    this.onViolation = null;
    this.warningShown = false;
    this.lastAppState = 'active';
    this.wasInactive = false; // Sadece inactive olup olmadığını takip et
  }

  // Pomodoro başladığında kilitleme aktif et
  activateLock(onViolationCallback) {
    this.isLocked = true;
    this.onViolation = onViolationCallback;
    this.lastAppState = 'active';
    this.wasInactive = false;
    
    // Ekran yönünü kilitle
    ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT);
    
    // AppState değişikliklerini dinle
    this.appStateSubscription = AppState.addEventListener('change', this.handleAppStateChange);
    
    // Periyodik kontrol başlat
    this.startMonitoring();
  }

  handleAppStateChange = (nextAppState) => {
    if (this.isLocked) {
      console.log('AppState değişti:', this.lastAppState, '->', nextAppState);
      
      if (nextAppState === 'active') {
        // Uygulama aktif - sayaç sıfırla
        console.log('Uygulama aktif - sayaç sıfırlandı');
        this.unlockTime = 0;
        this.warningShown = false;
        this.wasInactive = false;
      } else if (nextAppState === 'inactive') {
        // Ekran kilidi veya geçiş durumu - henüz sayaç başlatma
        console.log('Uygulama inactive (ekran kilidi veya geçiş)');
        this.wasInactive = true;
        // Sayaç başlatma, sadece flag'i işaretle
      } else if (nextAppState === 'background') {
        // Arka plana gitti
        if (this.wasInactive) {
          // inactive -> background = Başka uygulamaya geçildi
          console.log('Başka uygulamaya geçildi - sayaç başladı');
          this.unlockTime = Date.now();
          this.warningShown = false;
        } else {
          // Direkt background = Ekran kilidi (cihaz kapatıldı)
          console.log('Ekran kilidi (cihaz kapatıldı) - sayaç başlamadı');
          this.unlockTime = 0; // Sayaç başlatma
        }
        this.wasInactive = false;
      }
      
      this.lastAppState = nextAppState;
    }
  }

  startMonitoring() {
    this.checkInterval = setInterval(() => {
      if (this.isLocked && this.unlockTime > 0) {
        const elapsedTime = Date.now() - this.unlockTime;
        const elapsedSeconds = Math.floor(elapsedTime / 1000);
        const remainingSeconds = 15 - elapsedSeconds;
        
        console.log('Arka planda geçen süre:', elapsedSeconds, 'saniye');
        
        // 10 saniye geçtiğinde uyarı ver (5 saniye kaldı)
        if (elapsedSeconds === 10 && !this.warningShown) {
          console.log('Uyarı: 5 saniye kaldı!');
          if (typeof alert !== 'undefined') {
            alert('⚠️ Uyarı: Uygulamaya dönmezseniz 5 saniye içinde Pomodoro iptal edilecek!');
          }
          this.warningShown = true;
        }
        
        if (elapsedTime > this.maxUnlockDuration) {
          // Uygulama 15 saniyeden fazla arka planda kaldı, pomodoro'yu iptal et
          console.log('15 saniye aşıldı! Pomodoro iptal ediliyor...');
          this.deactivateLock();
          if (this.onViolation) {
            this.onViolation();
          }
        }
      }
    }, 1000);
  }

  // Pomodoro bittiğinde kilidi kaldır
  deactivateLock() {
    this.isLocked = false;
    this.unlockTime = 0;
    this.warningShown = false;
    this.lastAppState = 'active';
    this.wasInactive = false;
    
    if (this.appStateSubscription) {
      this.appStateSubscription.remove();
    }
    
    if (this.checkInterval) {
      clearInterval(this.checkInterval);
    }
    
    ScreenOrientation.unlockAsync();
  }
}

export default new ScreenLockService();
