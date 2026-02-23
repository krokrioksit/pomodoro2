import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import screenLockService from '../services/screenLockService';
import notificationService from '../services/notificationService';
import storageService from '../services/storageService';
import authService from '../services/authService';
import rankingService from '../services/rankingService';
import streakService from '../services/streakService';

export default function TimerScreen({ route, navigation }) {
  const { template, isGroupSession, groupId } = route.params;
  const [timeLeft, setTimeLeft] = useState(template.workDuration * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const [cycleCount, setCycleCount] = useState(0);
  const [elapsedTime, setElapsedTime] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            handleTimerComplete();
            return 0;
          }
          return prev - 1;
        });
        setElapsedTime(prev => prev + 1);
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]);

  const handleStart = () => {
    console.log('Pomodoro başlatılıyor...');
    setElapsedTime(0); // Başlangıçta sıfırla
    setIsRunning(true);
    
    screenLockService.activateLock(() => {
      alert('Pomodoro İptal Edildi: Telefon 15 saniyeden fazla açık kaldı. Pomodoro sonlandırıldı.');
      handleStop();
    });

    notificationService.scheduleWorkEndNotification(template.workDuration);
  };

  const handlePause = () => {
    console.log('Pomodoro duraklatıldı. Geçen süre:', elapsedTime, 'saniye');
    setIsRunning(false);
  };

  const handleStop = async () => {
    console.log('handleStop çağrıldı');
    console.log('elapsedTime:', elapsedTime);
    console.log('isBreak:', isBreak);
    
    setIsRunning(false);
    screenLockService.deactivateLock();
    
    // Geçen süreyi kaydet (dakika cinsinden)
    if (elapsedTime > 0 && !isBreak) {
      const elapsedMinutes = Math.floor(elapsedTime / 60);
      console.log('elapsedMinutes:', elapsedMinutes);
      
      if (elapsedMinutes > 0) {
        console.log('Kısmi pomodoro kaydediliyor...');
        await storageService.savePartialPomodoro({
          template: template.name,
          duration: elapsedMinutes,
          completed: false
        });
        console.log(`${elapsedMinutes} dakika kısmi pomodoro kaydedildi`);
        alert(`${elapsedMinutes} dakika çalışma süreniz kaydedildi`);
      } else {
        console.log('1 dakikadan az, kaydedilmedi');
        alert('En az 1 dakika çalışmalısınız');
      }
    } else {
      console.log('Kayıt yapılmadı - elapsedTime:', elapsedTime, 'isBreak:', isBreak);
    }
    
    setTimeLeft(template.workDuration * 60);
    setElapsedTime(0);
    setIsBreak(false);
    setCycleCount(0);
  };

  const handleTimerComplete = async () => {
    setIsRunning(false);
    screenLockService.deactivateLock();

    if (!isBreak) {
      await storageService.savePomodoro({
        template: template.name,
        duration: template.workDuration
      });

      // Ranking güncelle
      const user = await authService.getCurrentUser();
      if (user) {
        await rankingService.updateUserWeeklyScore(user.id, 1);
        
        // Streak güncelle
        const newStreak = await streakService.updateStreak(user.id);
        console.log('Yeni streak:', newStreak);
      }

      const newCycleCount = cycleCount + 1;
      setCycleCount(newCycleCount);

      const isLongBreak = newCycleCount % template.cyclesBeforeLongBreak === 0;
      const breakDuration = isLongBreak ? template.longBreak : template.shortBreak;

      notificationService.sendImmediateNotification(
        '🍅 Harika İş!',
        `${isLongBreak ? 'Uzun' : 'Kısa'} mola zamanı: ${breakDuration} dakika`
      );

      const startBreakNow = window.confirm(`Harika İş! ${isLongBreak ? 'Uzun' : 'Kısa'} mola zamanı: ${breakDuration} dakika. Molaya başlamak ister misiniz?`);
      if (startBreakNow) {
        startBreak(breakDuration);
      }
    } else {
      notificationService.sendImmediateNotification(
        '☕ Mola Bitti',
        'Yeni bir çalışma seansına hazır mısın?'
      );

      const continueWork = window.confirm('Mola Bitti! Yeni bir çalışma seansına hazır mısın?');
      if (continueWork) {
        startWork();
      } else {
        handleStop();
      }
    }
  };

  const startBreak = (duration) => {
    setIsBreak(true);
    setTimeLeft(duration * 60);
    setIsRunning(true);
    notificationService.scheduleBreakEndNotification(duration);
  };

  const startWork = () => {
    setIsBreak(false);
    setTimeLeft(template.workDuration * 60);
    setIsRunning(true);
    screenLockService.activateLock(() => {
      alert('Pomodoro İptal Edildi: Telefon 15 saniyeden fazla açık kaldı.');
      handleStop();
    });
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.templateName}>{template.name}</Text>
      
      <View style={styles.timerContainer}>
        <Text style={styles.statusText}>
          {isBreak ? 'MOLA' : 'ÇALIŞMA'}
        </Text>
        <Text style={styles.timer}>{formatTime(timeLeft)}</Text>
        <Text style={styles.cycleText}>Döngü: {cycleCount}</Text>
        <Text style={styles.elapsedText}>
          Geçen: {Math.floor(elapsedTime / 60)} dk {elapsedTime % 60} sn
        </Text>
      </View>

      <View style={styles.controls}>
        {!isRunning ? (
          <TouchableOpacity style={styles.startBtn} onPress={handleStart}>
            <Text style={styles.btnText}>Başla</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.pauseBtn} onPress={handlePause}>
            <Text style={styles.btnText}>Duraklat</Text>
          </TouchableOpacity>
        )}
        
        <TouchableOpacity style={styles.stopBtn} onPress={handleStop}>
          <Text style={styles.btnText}>Durdur</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.warningText}>
        ⚠️ Başka uygulamaya geçerseniz 15 saniye içinde dönmelisiniz
      </Text>
      <Text style={styles.infoText}>
        💡 Ekran kilidi (cihaz kapatma) Pomodoro'yu iptal etmez
      </Text>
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
  templateName: {
    fontSize: 24,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 40,
  },
  timerContainer: {
    alignItems: 'center',
    marginBottom: 60,
  },
  statusText: {
    fontSize: 20,
    color: '#e94560',
    marginBottom: 20,
    fontWeight: 'bold',
  },
  timer: {
    fontSize: 72,
    color: '#fff',
    fontWeight: 'bold',
  },
  cycleText: {
    fontSize: 18,
    color: '#aaa',
    marginTop: 10,
  },
  elapsedText: {
    fontSize: 14,
    color: '#4ade80',
    marginTop: 5,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 15,
  },
  startBtn: {
    backgroundColor: '#e94560',
    padding: 20,
    borderRadius: 10,
    flex: 1,
  },
  pauseBtn: {
    backgroundColor: '#f39c12',
    padding: 20,
    borderRadius: 10,
    flex: 1,
  },
  stopBtn: {
    backgroundColor: '#0f3460',
    padding: 20,
    borderRadius: 10,
    flex: 1,
  },
  btnText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  warningText: {
    color: '#f39c12',
    textAlign: 'center',
    marginTop: 40,
    fontSize: 14,
  },
  infoText: {
    fontSize: 12,
    color: '#4ade80',
    textAlign: 'center',
    marginTop: 5,
  },
});
