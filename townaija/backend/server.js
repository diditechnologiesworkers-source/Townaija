require('dotenv').config();
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());

const apiRoutes = require('./routes/api');
app.use('/api', apiRoutes);

// Basic health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'TowNaija Backend' });
});

// Socket logic (simplified for now)
io.on('connection', (socket) => {
  console.log('a user connected:', socket.id);

  socket.on('update_location', (data) => {
    // data: { userId, lat, lng, role: 'driver' | 'client' }
    socket.broadcast.emit('location_updated', data);
  });

  socket.on('disconnect', () => {
    console.log('user disconnected');
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`TowNaija Backend running on port ${PORT}`);
});
