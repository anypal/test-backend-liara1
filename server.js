require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
    origin: process.env.CORS_ORIGIN || '*',
    credentials: true
}));
app.use(express.json());

// Logging middleware
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

// ================== ROUTES ==================

// 1. Health Check Endpoint
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        message: 'Server is running!',
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV || 'development'
    });
});

// 2. Root Endpoint
app.get('/', (req, res) => {
    res.json({
        message: '🚀 Welcome to Test Backend API',
        version: '1.0.0',
        endpoints: {
            health: '/health',
            info: '/api/info',
            echo: '/api/echo',
            user: '/api/user/:name',
            time: '/api/time'
        }
    });
});

// 3. Info Endpoint - Shows server info
app.get('/api/info', (req, res) => {
    res.json({
        server: 'Test Backend for Liara',
        nodeVersion: process.version,
        platform: process.platform,
        uptime: process.uptime(),
        memory: {
            used: Math.round(process.memoryUsage().heapUsed / 1024 / 1024) + ' MB',
            total: Math.round(process.memoryUsage().heapTotal / 1024 / 1024) + ' MB'
        }
    });
});

// 4. Echo Endpoint - Returns what you send
app.post('/api/echo', (req, res) => {
    res.json({
        message: 'Echo endpoint',
        receivedData: req.body,
        timestamp: new Date().toISOString()
    });
});

// 5. User Greeting Endpoint
app.get('/api/user/:name', (req, res) => {
    const { name } = req.params;
    res.json({
        message: `سلام ${name}! به API تستی خوش آمدی 👋`,
        timestamp: new Date().toISOString()
    });
});

// 6. Current Time Endpoint
app.get('/api/time', (req, res) => {
    const now = new Date();
    res.json({
        iso: now.toISOString(),
        local: now.toLocaleString('fa-IR'),
        timestamp: now.getTime(),
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
    });
});

// 7. Test Database Connection (Simulated)
app.get('/api/db-test', (req, res) => {
    const dbUrl = process.env.DATABASE_URL;

    if (!dbUrl) {
        return res.status(500).json({
            status: 'error',
            message: 'DATABASE_URL not configured'
        });
    }

    // در واقعیت، اینجا باید اتصال به دیتابیس تست بشه
    // برای الان فقط چک می‌کنیم که متغیر تنظیم شده یا نه
    res.json({
        status: 'success',
        message: 'Database URL is configured',
        hasDatabase: true,
        // فقط چند کاراکتر اول رو نشون میدیم (امنیتی)
        dbUrlPrefix: dbUrl.substring(0, 20) + '...'
    });
});

// 404 Handler
app.use((req, res) => {
    res.status(404).json({
        error: 'Not Found',
        message: `Route ${req.path} does not exist`,
        availableRoutes: ['/', '/health', '/api/info', '/api/echo', '/api/user/:name', '/api/time', '/api/db-test']
    });
});

// Error Handler
app.use((err, req, res, next) => {
    console.error('Error:', err.message);
    res.status(500).json({
        error: 'Internal Server Error',
        message: err.message
    });
});

// Start Server
app.listen(PORT, () => {
    console.log('==========================================');
    console.log(`🚀 Server is running on port ${PORT}`);
    console.log(`📍 Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`🌍 Access at: http://localhost:${PORT}`);
    console.log('==========================================');
});
