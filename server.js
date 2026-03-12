import dotenv from "dotenv";
// Load environment variables FIRST, before any other imports
dotenv.config();

import express from "express";
import ragRoutes from "./routes/ragRoutes.js";
import { initializeVectorStore } from "./services/initializeDB.js";

const app = express();
app.use(express.json());

// Enable CORS for mobile app
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    next();
});

app.use("/api", ragRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ status: 'ok', message: 'RAG Server is running' });
});

// Initialize vector store and start server
const PORT = 3545;
const HOST = '0.0.0.0'; // Listen on all network interfaces

async function startServer() {
    try {
        // Load knowledge base into vector store
        await initializeVectorStore();
        
        app.listen(PORT, HOST, () => {
            console.log(`🚀 RAG Server started at http://localhost:${PORT}`);
            console.log(`📱 Server is accessible on all network interfaces (${HOST}:${PORT})`);
            console.log(`📱 Android Emulator: Use http://10.0.2.2:${PORT}`);
            console.log(`📱 Physical Device: Use http://10.12.48.122:${PORT}`);
            console.log(`📱 Ready to accept requests from mobile app\n`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
}

startServer();