import { Audio } from 'expo-av';

class SoundService {
  constructor() {
    this.sounds = {};
  }

  async loadSounds() {
    try {
      await Audio.setAudioModeAsync({
        playsInSilentModeIOS: true,
        staysActiveInBackground: true,
      });
    } catch (error) {
      console.error('Ses yüklenemedi:', error);
    }
  }

  async playTickSound() {
    try {
      const { sound } = await Audio.Sound.createAsync(
        require('../../assets/sounds/tick.mp3')
      );
      await sound.playAsync();
    } catch (error) {
      console.log('Tick sesi çalınamadı');
    }
  }

  async playCompleteSound() {
    try {
      const { sound } = await Audio.Sound.createAsync(
        require('../../assets/sounds/complete.mp3')
      );
      await sound.playAsync();
    } catch (error) {
      console.log('Complete sesi çalınamadı');
    }
  }
}

export default new SoundService();
