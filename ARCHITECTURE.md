# Sistem Mimarisi

## 📐 Genel Mimari

```
┌─────────────────────────────────────────────────────────────┐
│                     React Native App                         │
│                    (Expo / Web / Mobile)                     │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       │ HTTP/HTTPS
                       │ REST API
                       │
┌──────────────────────▼──────────────────────────────────────┐
│                   Express.js Server                          │
│                    (Port 3001)                               │
│                                                              │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐           │
│  │   Auth     │  │  Pomodoro  │  │   Groups   │           │
│  │  Routes    │  │   Routes   │  │   Routes   │           │
│  └────────────┘  └────────────┘  └────────────┘           │
│                                                              │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐           │
│  │  Streak    │  │  Friends   │  │ Invitations│           │
│  │  Routes    │  │   Routes   │  │   Routes   │           │
│  └────────────┘  └────────────┘  └────────────┘           │
│                                                              │
│  ┌────────────┐  ┌────────────┐                            │
│  │ Settings   │  │  Socket.io │                            │
│  │  Routes    │  │  (Groups)  │                            │
│  └────────────┘  └────────────┘                            │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       │ mysql2
                       │ Connection Pool
                       │
┌──────────────────────▼──────────────────────────────────────┐
│                    MySQL Database                            │
│                   (pomodoro_app)                             │
│                                                              │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐      │
│  │  users   │ │  groups  │ │pomodoro_ │ │ streaks  │      │
│  │          │ │          │ │ history  │ │          │      │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘      │
│                                                              │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐      │
│  │ friend-  │ │  group_  │ │  group_  │ │ rankings │      │
│  │  ships   │ │membership│ │invitation│ │          │      │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘      │
│                                                              │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐                    │
│  │  user_   │ │ streak_  │ │notifica- │                    │
│  │ settings │ │  dates   │ │  tions   │                    │
│  └──────────┘ └──────────┘ └──────────┘                    │
└─────────────────────────────────────────────────────────────┘
```

## 🔄 Veri Akışı

### 1. Kullanıcı Kaydı
```
User Input (Email, Password, Username)
    ↓
LoginScreen.js
    ↓
authService.register()
    ↓
apiService.register()
    ↓
HTTP POST /api/auth/register
    ↓
server/routes/auth.js
    ↓
bcrypt.hash(password)
    ↓
MySQL INSERT INTO users
    ↓
jwt.sign(userData)
    ↓
Response { token, user }
    ↓
AsyncStorage.setItem('authToken')
    ↓
Navigate to HomeScreen
```

### 2. Pomodoro Kaydetme
```
Timer Complete
    ↓
TimerScreen.js
    ↓
storageService.savePomodoro()
    ↓
apiService.savePomodoro()
    ↓
HTTP POST /api/pomodoro/save
    ↓
server/routes/pomodoro.js
    ↓
MySQL INSERT INTO pomodoro_history
    ↓
streakService.updateStreak()
    ↓
apiService.updateStreak()
    ↓
HTTP POST /api/streak/update
    ↓
MySQL UPDATE streaks
    ↓
Response { success: true }
    ↓
Update UI
```

### 3. Grup Oluşturma
```
User Input (Name, Description)
    ↓
CreateGroupScreen.js
    ↓
groupDataService.createGroup()
    ↓
apiService.createGroup()
    ↓
HTTP POST /api/groups/create
    ↓
server/routes/groups.js
    ↓
MySQL INSERT INTO groups
    ↓
MySQL INSERT INTO group_memberships (creator)
    ↓
Response { groupId }
    ↓
Navigate to GroupsScreen
```

## 🏗️ Katmanlı Mimari

```
┌─────────────────────────────────────────┐
│         Presentation Layer              │
│  (Screens, Components, Navigation)      │
└──────────────┬──────────────────────────┘
               │
┌──────────────▼──────────────────────────┐
│         Service Layer                   │
│  (authService, storageService, etc.)    │
└──────────────┬──────────────────────────┘
               │
┌──────────────▼──────────────────────────┐
│         API Layer                       │
│  (apiService - HTTP requests)           │
└──────────────┬──────────────────────────┘
               │
               │ Network
               │
┌──────────────▼──────────────────────────┐
│         Backend Routes                  │
│  (Express.js route handlers)            │
└──────────────┬──────────────────────────┘
               │
┌──────────────▼──────────────────────────┐
│         Database Layer                  │
│  (MySQL queries, connection pool)       │
└─────────────────────────────────────────┘
```

## 🔐 Kimlik Doğrulama Akışı

```
┌──────────────┐
│   Register   │
│   / Login    │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│  JWT Token   │
│  Generated   │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│ Store Token  │
│ AsyncStorage │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│ All API Calls│
│ Include Token│
│ in Header    │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│   Backend    │
│  Validates   │
│    Token     │
└──────────────┘
```

## 📊 Veritabanı İlişkileri

```
users (1) ──────────── (*) pomodoro_history
  │
  │ (1) ──────────── (1) streaks
  │
  │ (1) ──────────── (*) streak_dates
  │
  │ (1) ──────────── (1) user_settings
  │
  │ (1) ──────────── (*) friendships
  │         │
  │         └──────────── (*) users (friend_id)
  │
  │ (1) ──────────── (*) group_memberships
  │                           │
  │                           └──── (*) groups
  │
  │ (1) ──────────── (*) group_invitations
  │                           │
  │                           └──── (*) groups
  │
  └─ (1) ──────────── (*) rankings
                              │
                              └──── (*) groups
```

## 🔄 Real-time Grup Senkronizasyonu

```
┌─────────────┐         ┌─────────────┐
│   User A    │         │   User B    │
└──────┬──────┘         └──────┬──────┘
       │                       │
       │ Socket.io Connect     │
       ├───────────────────────┤
       │                       │
       │ joinGroup(groupId)    │
       ├──────────►            │
       │                       │
       │            joinGroup(groupId)
       │            ◄──────────┤
       │                       │
       │ statusUpdate('working')
       ├──────────►            │
       │                       │
       │ ◄──────────────────── │
       │  groupMembers event   │
       │                       │
       │  Both see each other  │
       │  in real-time         │
       │                       │
```

## 📱 Uygulama Yapısı

```
src/
├── screens/              # UI Screens
│   ├── HomeScreen.js
│   ├── TimerScreen.js
│   ├── LoginScreen.js
│   ├── ProfileScreen.js
│   ├── GroupsScreen.js
│   └── ...
│
├── services/            # Business Logic
│   ├── apiService.js    # API calls
│   ├── authService.js   # Authentication
│   ├── storageService.js
│   ├── groupDataService.js
│   ├── streakService.js
│   ├── friendService.js
│   └── invitationService.js
│
├── components/          # Reusable Components
│   ├── StatisticsCard.js
│   ├── StreakDisplay.js
│   └── ...
│
├── data/               # Static Data
│   └── pomodoroTemplates.js
│
├── config/             # Configuration
│   └── config.js       # Server URL
│
└── App.js              # Main App & Navigation
```

## 🖥️ Server Yapısı

```
server/
├── config/
│   └── database.js      # MySQL connection pool
│
├── routes/              # API Routes
│   ├── auth.js
│   ├── pomodoro.js
│   ├── groups.js
│   ├── streak.js
│   ├── friends.js
│   ├── invitations.js
│   └── settings.js
│
├── index.js             # Main server file
├── database.sql         # Database schema
├── .env                 # Environment variables
└── package.json         # Dependencies
```

## 🔒 Güvenlik Katmanları

```
┌─────────────────────────────────────────┐
│  1. Input Validation                    │
│     (Frontend & Backend)                │
└──────────────┬──────────────────────────┘
               │
┌──────────────▼──────────────────────────┐
│  2. JWT Token Authentication            │
│     (Bearer Token in Headers)           │
└──────────────┬──────────────────────────┘
               │
┌──────────────▼──────────────────────────┐
│  3. Password Hashing                    │
│     (bcrypt with salt)                  │
└──────────────┬──────────────────────────┘
               │
┌──────────────▼──────────────────────────┐
│  4. SQL Injection Protection            │
│     (Prepared Statements)               │
└──────────────┬──────────────────────────┘
               │
┌──────────────▼──────────────────────────┐
│  5. CORS Configuration                  │
│     (Allowed origins)                   │
└─────────────────────────────────────────┘
```

## 🚀 Deployment Mimarisi (Gelecek)

```
┌─────────────────────────────────────────┐
│         Mobile App (Expo)               │
│    iOS / Android / Web                  │
└──────────────┬──────────────────────────┘
               │
               │ HTTPS
               │
┌──────────────▼──────────────────────────┐
│         Load Balancer                   │
│         (nginx / AWS ELB)               │
└──────────────┬──────────────────────────┘
               │
       ┌───────┴───────┐
       │               │
┌──────▼──────┐ ┌─────▼───────┐
│  Server 1   │ │  Server 2   │
│  (Node.js)  │ │  (Node.js)  │
└──────┬──────┘ └─────┬───────┘
       │               │
       └───────┬───────┘
               │
┌──────────────▼──────────────────────────┐
│         MySQL Master                    │
│         (Primary Database)              │
└──────────────┬──────────────────────────┘
               │
       ┌───────┴───────┐
       │               │
┌──────▼──────┐ ┌─────▼───────┐
│  MySQL      │ │  MySQL      │
│  Replica 1  │ │  Replica 2  │
└─────────────┘ └─────────────┘
```

## 📈 Ölçeklenebilirlik

### Horizontal Scaling
- Multiple Express.js instances
- Load balancer
- Session management (Redis)

### Vertical Scaling
- Increase server resources
- Optimize queries
- Add indexes

### Database Scaling
- Master-slave replication
- Read replicas
- Sharding (future)

## 🎯 Performans Optimizasyonları

1. **Connection Pooling:** 10 concurrent connections
2. **Indexes:** All foreign keys and search fields
3. **Prepared Statements:** Prevent SQL injection + performance
4. **Efficient Queries:** JOIN optimization
5. **Caching:** (Future - Redis)

## 📝 Notlar

- Socket.io sadece grup real-time özellikleri için kullanılıyor
- Diğer tüm işlemler REST API üzerinden
- JWT token'lar 30 gün geçerli
- Connection pool 10 bağlantı ile sınırlı
- Tüm şifreler bcrypt ile hash'leniyor (10 rounds)
