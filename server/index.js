require('dotenv').config();
const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// API Routes
const authRoutes = require('./routes/auth');
const pomodoroRoutes = require('./routes/pomodoro');
const groupRoutes = require('./routes/groups');
const streakRoutes = require('./routes/streak');
const friendRoutes = require('./routes/friends');
const invitationRoutes = require('./routes/invitations');
const settingsRoutes = require('./routes/settings');
const feedbackRoutes = require('./routes/feedback');

app.use('/api/auth', authRoutes);
app.use('/api/pomodoro', pomodoroRoutes);
app.use('/api/groups', groupRoutes);
app.use('/api/streak', streakRoutes);
app.use('/api/friends', friendRoutes);
app.use('/api/invitations', invitationRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/feedback', feedbackRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Sunucu çalışıyor' });
});

const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
    credentials: true
  },
  transports: ['websocket', 'polling'],
  allowEIO3: true
});

const groups = new Map();

io.on('connection', (socket) => {
  console.log('Yeni kullanıcı bağlandı:', socket.id);

  socket.on('joinGroup', ({ groupId, userId, userName }) => {
    socket.join(groupId);
    
    if (!groups.has(groupId)) {
      groups.set(groupId, new Map());
    }
    
    groups.get(groupId).set(userId, {
      socketId: socket.id,
      userName,
      status: 'idle',
      joinedAt: Date.now()
    });

    const members = Array.from(groups.get(groupId).values());
    io.to(groupId).emit('groupMembers', members);
    
    console.log(`${userName} ${groupId} grubuna katıldı`);
  });

  socket.on('leaveGroup', ({ groupId }) => {
    socket.leave(groupId);
    
    if (groups.has(groupId)) {
      const group = groups.get(groupId);
      for (const [userId, user] of group.entries()) {
        if (user.socketId === socket.id) {
          group.delete(userId);
          break;
        }
      }
      
      const members = Array.from(group.values());
      io.to(groupId).emit('groupMembers', members);
    }
  });

  socket.on('statusUpdate', ({ groupId, status }) => {
    if (groups.has(groupId)) {
      const group = groups.get(groupId);
      for (const [userId, user] of group.entries()) {
        if (user.socketId === socket.id) {
          user.status = status;
          break;
        }
      }
      
      const members = Array.from(group.values());
      io.to(groupId).emit('groupMembers', members);
    }
  });

  socket.on('disconnect', () => {
    console.log('Kullanıcı ayrıldı:', socket.id);
    
    for (const [groupId, group] of groups.entries()) {
      for (const [userId, user] of group.entries()) {
        if (user.socketId === socket.id) {
          group.delete(userId);
          const members = Array.from(group.values());
          io.to(groupId).emit('groupMembers', members);
          break;
        }
      }
    }
  });
});

const PORT = process.env.PORT || 3001;
server.listen(PORT, '0.0.0.0', () => {
  console.log(`Sunucu ${PORT} portunda çalışıyor`);
  console.log(`Local: http://localhost:${PORT}`);
  console.log(`Network: http://<your-ip>:${PORT}`);
});
