const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/db');
const MindMap = require('./models/MindMap');
const mindMapRoutes = require('./routes/mindMapRoutes');

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: process.env.CLIENT_URL,
        methods: ["GET", "POST"],
    }
});

app.use(cors());
app.use(express.json());

require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI;


app.use('/api/mindmaps', mindMapRoutes);

io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);

    socket.on('joinRoom', (roomId) => {
        socket.join(roomId);
        console.log(`User ${socket.id} joined room ${roomId}`);
    });

    socket.on('updateMap', (data) => {
        const { roomId, updatedMap } = data;
        socket.to(roomId).emit('mapUpdated', updatedMap);
    });
    socket.on('disconnect', () => {
        console.log('User disconnected: ', socket.id);
    });
}); 

connectDB();

const PORT = process.env.PORT || 5000;

app.get('/', (req, res) => {
    res.send('Collaborative Mind Map Backend is running!');
});


server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});