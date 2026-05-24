import swaggerUi from 'swagger-ui-express';

// Простая документация без внешнего файла
const spec = {
    openapi: '3.0.0',
    info: {
        title: 'Chat API',
        description: 'API для чат-приложения',
        version: '1.0.0'
    },
    servers: [
        { url: 'http://localhost:3000', description: 'Локальный сервер' }
    ],
    paths: {
        '/api/auth/register': {
            post: {
                summary: 'Регистрация',
                tags: ['Auth'],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                type: 'object',
                                properties: {
                                    email: { type: 'string' },
                                    password: { type: 'string' },
                                    name: { type: 'string' }
                                }
                            }
                        }
                    }
                },
                responses: { '201': { description: 'Успешно' } }
            }
        },
        '/api/auth/login': {
            post: {
                summary: 'Вход',
                tags: ['Auth'],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: {
                                type: 'object',
                                properties: {
                                    email: { type: 'string' },
                                    password: { type: 'string' }
                                }
                            }
                        }
                    }
                },
                responses: { '200': { description: 'Успешно' } }
            }
        },
        '/api/rooms': {
            get: {
                summary: 'Все комнаты',
                tags: ['Rooms'],
                responses: { '200': { description: 'Список комнат' } }
            }
        }
    }
};

export { swaggerUi, spec };