/**
 * ============================================================
 * Library Management System - Main Server
 * 
 * Full-Stack Web Application with DSA Concepts
 * Built with: Node.js, Express, MySQL
 * 
 * Features:
 * - Admin & Student Authentication
 * - Book Management (CRUD)
 * - Student Management (CRUD)
 * - Issue & Return Books
 * - Fine Calculation
 * - Waiting List (Queue)
 * - DSA: LinkedList, Search, Sort algorithms
 * 
 * Author: Rahul Rokalla
 * ============================================================
 */

const express = require('express');
const session = require('express-session');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const { testConnection } = require('./config/database');

// Import Routes
const authRoutes = require('./routes/auth');
const dashboardRoutes = require('./routes/dashboard');
const bookRoutes = require('./routes/books');
const studentRoutes = require('./routes/students');
const transactionRoutes = require('./routes/transactions');

// Initialize Express App
const app = express();
const PORT = process.env.PORT || 3000;

// ============================================================
// Middleware Configuration
// ============================================================

// Parse JSON request bodies
app.use(express.json());

// Parse URL-encoded form data
app.use(express.urlencoded({ extended: true }));

// Enable CORS for cross-origin requests
app.use(cors({
    origin: true,
    credentials: true
}));

// Session management for authentication
app.use(session({
    secret: process.env.SESSION_SECRET || 'library_secret_key',
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false,          // Set to true in production with HTTPS
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000  // 24 hours
    }
}));

// Serve static files from 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// ============================================================
// API Routes
// ============================================================
app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/transactions', transactionRoutes);

// ============================================================
// Page Routes
// ============================================================

// Login page (default)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Admin dashboard
app.get('/admin', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

// Student dashboard
app.get('/student', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'student.html'));
});

// ============================================================
// Error Handling
// ============================================================

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error('Server Error:', err);
    res.status(500).json({
        success: false,
        message: 'Internal server error'
    });
});

// ============================================================
// Start Server
// ============================================================
async function startServer() {
    console.log('');
    console.log('╔══════════════════════════════════════════════╗');
    console.log('║   📚 Library Management System              ║');
    console.log('║   DSA-Based Full Stack Web Application      ║');
    console.log('╚══════════════════════════════════════════════╝');
    console.log('');

    // Test database connection
    const dbConnected = await testConnection();

    if (!dbConnected) {
        console.error('\n⚠️  Starting server without database connection.');
        console.error('   Run "npm run setup-db" to initialize the database.\n');
    }

    app.listen(PORT, () => {
        console.log(`\n🚀 Server running at: http://localhost:${PORT}`);
        console.log(`📖 Admin Dashboard:   http://localhost:${PORT}/admin`);
        console.log(`🎓 Student Dashboard: http://localhost:${PORT}/student`);
        console.log('');
        console.log('📋 Login Credentials:');
        console.log('   Admin  → Username: admin    | Password: admin123');
        console.log('   Student → ID: STU001-STU005 | Password: student123');
        console.log('');
    });
}

startServer();
