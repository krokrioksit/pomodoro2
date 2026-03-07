import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import TimerScreen from './screens/TimerScreen';
import GroupsScreen from './screens/GroupsScreen';
import GroupSessionScreen from './screens/GroupSessionScreen';
import SettingsScreen from './screens/SettingsScreen';
import CreateGroupScreen from './screens/CreateGroupScreen';
import ProfileScreen from './screens/ProfileScreen';
import UserSearchScreen from './screens/UserSearchScreen';
import UserProfileScreen from './screens/UserProfileScreen';
import GroupRankingScreen from './screens/GroupRankingScreen';
import AdminScreen from './screens/AdminScreen';
import FeedbackScreen from './screens/FeedbackScreen';
import authService from './services/authService';

const Stack = createStackNavigator();

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Oturum bilgisini temizle
    const clearAuth = async () => {
      await authService.logout();
      setIsLoggedIn(false);
      setLoading(false);
    };
    clearAuth();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#1a1a2e' }}>
        <ActivityIndicator size="large" color="#e94560" />
        <Text style={{ color: '#fff', marginTop: 20 }}>Yükleniyor...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#1a1a2e' }}>
        <Text style={{ color: '#e94560', fontSize: 18, marginBottom: 10 }}>Hata!</Text>
        <Text style={{ color: '#fff' }}>{error}</Text>
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={isLoggedIn ? 'Home' : 'Login'}
        screenOptions={{
          headerStyle: {
            backgroundColor: '#16213e',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen 
          name="Login" 
          component={LoginScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen 
          name="Home" 
          component={HomeScreen}
          options={{ title: 'FocusFlow' }}
        />
        <Stack.Screen 
          name="Timer" 
          component={TimerScreen}
          options={{ title: 'Zamanlayıcı' }}
        />
        <Stack.Screen 
          name="Groups" 
          component={GroupsScreen}
          options={{ title: 'Gruplar' }}
        />
        <Stack.Screen 
          name="GroupSession" 
          component={GroupSessionScreen}
          options={{ title: 'Grup Oturumu' }}
        />
        <Stack.Screen 
          name="Settings" 
          component={SettingsScreen}
          options={{ title: 'Ayarlar' }}
        />
        <Stack.Screen 
          name="CreateGroup" 
          component={CreateGroupScreen}
          options={{ title: 'Grup Oluştur' }}
        />
        <Stack.Screen 
          name="Profile" 
          component={ProfileScreen}
          options={{ title: 'Hesabım' }}
        />
        <Stack.Screen 
          name="UserSearch" 
          component={UserSearchScreen}
          options={{ title: 'Kullanıcı Ara' }}
        />
        <Stack.Screen 
          name="UserProfile" 
          component={UserProfileScreen}
          options={{ title: 'Kullanıcı Profili' }}
        />
        <Stack.Screen 
          name="GroupRanking" 
          component={GroupRankingScreen}
          options={{ title: 'Grup Sıralaması' }}
        />
        <Stack.Screen 
          name="Admin" 
          component={AdminScreen}
          options={{ title: 'Admin Paneli' }}
        />
        <Stack.Screen 
          name="Feedback" 
          component={FeedbackScreen}
          options={{ title: 'Geri Bildirim' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
