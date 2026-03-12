// Initialize vector store with knowledge base
// This loads all documents from knowledgeBase.json and creates embeddings

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createEmbedding } from './embeddingService.js';
import { storeDocument } from './vectorStore.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function initializeVectorStore() {
    try {
        console.log('🚀 Initializing vector store with knowledge base...');
        
        const dataPath = path.join(__dirname, '../data/knowledgeBase.json');
        const rawData = fs.readFileSync(dataPath, 'utf-8');
        const knowledgeBase = JSON.parse(rawData);
        
        let count = 0;
        for (const item of knowledgeBase) {
            // Combine question and content for better context
            const fullText = `${item.category} - ${item.question}: ${item.content}`;
            
            // Create embedding for the document
            const embedding = await createEmbedding(fullText);
            
            // Store in vector store
            storeDocument(fullText, embedding, {
                id: item.id,
                category: item.category,
                question: item.question
            });
            
            count++;
            console.log(`✅ Loaded document ${count}/${knowledgeBase.length}: ${item.question}`);
        }
        
        console.log(`✨ Vector store initialized successfully with ${count} documents!\n`);
    } catch (error) {
        console.error('❌ Error initializing vector store:', error.message);
        throw error;
    }
}
