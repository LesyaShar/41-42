import express from 'express';
//import helmet from 'helmet';
import cors from 'cors';
import { swaggerUi, spec } from './swagger.js';
import authRouter from './routes/auth.js';
import roomsRouter from './routes/rooms.js';
import messagesRouter from './routes/messages.js';
import errorHandler from './middleware/errorHandler.js';
import config from './config.js';

const app = express();


// Helmet - защита HTTP заголовков
// app.use(helmet({
//     contentSecurityPolicy: {
//         directives: {
//             defaultSrc: ["'self'"],
//             scriptSrc: ["'self'", "'unsafe-inline'", "https://cdn.tailwindcss.com", "https://cdn.socket.io"],
//             styleSrc: ["'self'", "'unsafe-inline'", "https://cdn.tailwindcss.com"],
//             imgSrc: ["'self'", "data:"],
//             connectSrc: ["'self'", "ws://localhost:3000", "https://*.supabase.co"],
//         }
//     }
// }));

// CORS - разрешаем запросы с фронтенда
app.use(cors({
    origin: config.cors.origin,
    credentials: true
}));

// Парсинг JSON тела запроса
app.use(express.json());

// Раздача статических файлов (фронтенд)
app.use(express.static('public'));

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(spec));
app.use('/api/auth', authRouter);
app.use('/api/rooms', roomsRouter);
app.use('/api/rooms', messagesRouter);

// Проверка здоровья сервера
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() });
});
app.use(errorHandler);

export default app;