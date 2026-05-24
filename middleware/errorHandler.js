const errorHandler = (err, req, res, next) => {
    // ВРЕМЕННО: показываем полную ошибку для отладки
    console.error('❌ ОШИБКА:', err);
    
    res.status(err.statusCode || 500).json({
        status: 'error',
        message: err.message || 'Внутренняя ошибка сервера',
        stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
    });
};

export default errorHandler;