import { Server, Socket } from 'socket.io';
import { Server as HttpServer } from 'http';

let io: Server;

export const initSocket = (httpServer: HttpServer) => {
    io = new Server(httpServer, {
        cors: {
            origin: process.env.CLIENT_URL || "http://http://localhost:5173" ,
            credentials: true
        }
    });

    io.on('connection', (socket: Socket) => {
        console.log(`User connected: ${socket.id}`);

        socket.on('join_room', (room_id: string) => {
            socket.join(room_id);
            console.log(`${socket.id} joined room: ${room_id}`);
        });

        socket.on('leave_room', (room_id: string) => {
            socket.leave(room_id);
        });

        socket.on('disconnect', () => {
            console.log(`User disconnected: ${socket.id}`);
        });
    });

    return io;
};

export const getIO = () => io;