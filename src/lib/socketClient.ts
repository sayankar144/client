import { io } from 'socket.io-client';

const API_URL = import.meta.env.VITE_API_URL || 'https://server-1-2nae.onrender.com';

export const socket = io(API_URL);

socket.on('connect', () => {
    console.log('Connected to WebSocket server');
});

socket.on('disconnect', () => {
    console.log('Disconnected from WebSocket server');
});
