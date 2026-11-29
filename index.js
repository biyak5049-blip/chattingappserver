import express from 'express';
import http from 'http';
import { Server } from 'socket.io';

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: 'http://localhost:3000',
    methods: ['GET', 'POST'],
  },
  maxHttpBufferSize: 1e7,
});

server.listen(5173, () => {
  console.log('Server is running on port 5173');
});

io.on('connection', (socket) => {
  console.log('A user connected');

  socket.on('join', (roomId) => {
    socket.join(roomId);
    console.log(`User joined room: ${roomId}`);
  });

  socket.on('leave', (roomId) => {
    socket.leave(roomId);
    console.log(`User left room: ${roomId}`);
  });

  socket.on('send', (message) => {
    console.log(`Message received: ${message}`);
    socket.broadcast.emit('receive', message);
  });
});
