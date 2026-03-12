# RAG AI Assistant

A full-stack Retrieval Augmented Generation (RAG) application with a React Native mobile frontend and Node.js backend. Ask questions and get AI-powered answers based on a curated knowledge base.

## 🚀 Features

- **Intelligent Q&A**: Ask natural language questions and receive accurate answers
- **Vector Search**: Uses embeddings and cosine similarity for semantic search
- **Mobile-First**: Beautiful React Native UI with Expo
- **Real-time Results**: Fast query processing with relevance scoring
- **Knowledge Base**: Pre-loaded with technical documentation
- **Cross-Platform**: Works on iOS, Android, and web

## 🛠️ Tech Stack

### Backend
- **Node.js** & **Express.js** - REST API server
- **Vector Store** - Custom implementation for document embeddings
- **Cosine Similarity** - Semantic search algorithm
- **CORS Enabled** - Mobile app connectivity

### Mobile App
- **React Native** - Cross-platform mobile framework
- **Expo SDK 52** - Development and build tools
- **Axios** - HTTP client for API requests
- **React Navigation** - Navigation library

## 📋 Prerequisites

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **Expo Go** app (for testing on physical device)
- **Git**

## 📦 Installation

### 1. Clone the Repository
```bash
git clone <repository-url>
cd rag-app
```

### 2. Install Backend Dependencies
```bash
npm install
```

### 3. Install Mobile App Dependencies
```bash
cd mobile-app
npm install
```

## ⚙️ Configuration

### Backend Configuration
The backend server runs on port `3545` by default. You can modify this in `server.js`.

### Mobile App Configuration
Update the API URL in `mobile-app/config.js` based on your environment:

**Option 1: Physical Device (Same WiFi)**
```javascript
API_URL: 'http://YOUR_IP_ADDRESS:3545'
```
Find your IP address:
```bash
# macOS
ipconfig getifaddr en0

# Linux
hostname -I

# Windows
ipconfig
```

**Option 2: iOS Simulator**
```javascript
API_URL: 'http://localhost:3545'
```

**Option 3: Android Emulator**
```javascript
API_URL: 'http://10.0.2.2:3545'
```

## 🚀 Running the Application

### Start Backend Server
```bash
# From the root directory
npm start
```

You should see:
```
✨ Vector store initialized successfully with 12 documents!
🚀 RAG Server started at http://localhost:3545
📱 Ready to accept requests from mobile app
```

### Start Mobile App
```bash
# From mobile-app directory
cd mobile-app
npm start
```

Then:
- Press `i` for iOS simulator
- Press `a` for Android emulator
- Scan QR code with Expo Go app for physical device

## 📁 Project Structure

```
rag-app/
├── server.js                    # Main backend server
├── package.json                 # Backend dependencies
│
├── data/
│   └── knowledgeBase.json      # Document collection for RAG
│
├── routes/
│   └── ragRoutes.js            # API routes (/api/ask)
│
├── services/
│   ├── embeddingService.js     # Text embedding generation
│   ├── ragService.js           # RAG logic (query processing)
│   ├── vectorStore.js          # Vector database operations
│   └── initializeDB.js         # Database initialization
│
├── utils/
│   └── similarity.js           # Cosine similarity calculation
│
└── mobile-app/
    ├── App.js                  # Main app component
    ├── config.js               # Configuration (API URL)
    ├── package.json            # Mobile dependencies
    │
    ├── components/
    │   ├── SearchBar.js        # Search input component
    │   └── ResultCard.js       # Answer display component
    │
    ├── screens/
    │   └── HomeScreen.js       # Main app screen
    │
    ├── services/
    │   └── api.js              # API client (Axios)
    │
    └── theme/
        ├── colors.js           # Color palette
        └── typography.js       # Font styles
```

## 🔌 API Endpoints

### Health Check
```
GET /health
Response: { "status": "ok", "message": "RAG Server is running" }
```

### Ask Question
```
POST /api/ask
Body: { "query": "Your question here" }
Response: {
  "answer": "The answer to your question",
  "relevanceScore": 0.85,
  "sources": [...]
}
```

## 🎨 Features & Screenshots

### Search Interface
- Clean, intuitive search bar
- Real-time query submission
- Loading states

### Result Display
- Formatted answers with proper spacing
- Relevance score indicator
- Source document references
- Smooth scrolling

### Theme
- Custom color palette
- Typography system
- Responsive design

## 🐛 Troubleshooting

### Network Error: Cannot Connect to Backend

**Problem**: `ERR_NETWORK` or connection refused

**Solution**:
1. Verify backend is running: `curl http://localhost:3545/health`
2. Check your IP address hasn't changed
3. Update `mobile-app/config.js` with current IP
4. Ensure firewall allows port 3545
5. Reload mobile app (press `r` in Expo)

### Expo SDK Version Mismatch

**Problem**: SDK version incompatibility

**Solution**:
```bash
cd mobile-app
npm install expo@^52.0.0
npx expo install --fix
```

### Backend Won't Start

**Problem**: Port already in use

**Solution**:
```bash
# Find process using port 3545
lsof -i :3545

# Kill the process
kill -9 <PID>
```

### Module Not Found Errors

**Problem**: Missing dependencies

**Solution**:
```bash
# Backend
npm install

# Mobile app
cd mobile-app
npm install
```

## 📚 How It Works

1. **Document Loading**: Knowledge base documents are loaded from `data/knowledgeBase.json`
2. **Embedding Generation**: Each document is converted to a vector embedding
3. **Vector Store**: Embeddings are stored in an in-memory vector database
4. **Query Processing**: User queries are also converted to embeddings
5. **Similarity Search**: Cosine similarity finds the most relevant documents
6. **Answer Generation**: The most relevant answer is returned with a confidence score

## 🔧 Development

### Adding New Documents
Edit `data/knowledgeBase.json` and restart the backend server.

### Modifying the UI
- Colors: `mobile-app/theme/colors.js`
- Typography: `mobile-app/theme/typography.js`
- Components: `mobile-app/components/`

### API Changes
- Routes: `routes/ragRoutes.js`
- Business logic: `services/ragService.js`

## 📝 Environment Variables

Create a `.env` file in the root directory (optional):
```env
PORT=3545
NODE_ENV=development
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👥 Authors

- Your Name

## 🙏 Acknowledgments

- OpenAI for inspiration on RAG systems
- Expo team for excellent mobile development tools
- React Native community

## 📞 Support

For issues and questions:
- Open an issue on GitHub
- Contact: your-email@example.com

---

**Happy Coding! 🎉**
