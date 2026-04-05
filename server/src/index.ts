import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { createServer } from 'http';
import dotenv from 'dotenv';
import envOrThrow from './lib/envOrThrow';
import { prisma } from './lib/prisma';
import { initSocket } from './lib/socket';
import authRoutes from './routes/auth.routes';
import webRoutes from './routes/web.routes';

dotenv.config();

const app = express();
const httpServer = createServer(app);

initSocket(httpServer);

app.use(cors({
    origin: envOrThrow('CLIENT_URL'), 
    credentials: true,               
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(cookieParser());

app.use(authRoutes);
app.use(webRoutes);

app.get('/', (req, res) => {
    
    res.json({ 
        message: 'Server is running'
    });
});

const PORT = process.env.PORT || 3001;
httpServer.listen(PORT, async () => {
    try {
        await prisma.$connect();
        console.log(`-> Database connected:mysql:3306`);
        console.log(`-> Server running on http://localhost:${PORT}`);
    } catch (e) {
        console.error("Database connection failed:", e);
        process.exit(1);
    }
});
