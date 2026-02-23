import React, { useEffect, useState } from 'react';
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
import authService from './services/authService';

const Stack = createStackNavigator();

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const user = await authService.getCurrentUser();
    setIsLoggedIn(!!user);
    setLoading(false);
  };

  if (loading) {
    return null;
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
          options={{ title: 'Pomodoro' }}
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
      </Stack.Navigator>
    </NavigationContainer>
  );
}
