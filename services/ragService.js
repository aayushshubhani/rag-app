// RAG Service: Core logic for Retrieval-Augmented Generation
// Flow:
// 1. User asks a question
// 2. Convert question to embedding
// 3. Find top-K most similar documents from vector store
// 4. Inject relevant context into Gemini prompt
// 5. Generate and return AI answer

import { createEmbedding } from "./embeddingService.js";
import { storeDocument, getAllDocuments } from "./vectorStore.js";
import { cosineSimilarity } from "../utils/similarity.js";
import { GoogleGenerativeAI } from "@google/generative-ai";

// Upload a new document to the knowledge base
export async function uploadDocument(req, res) {
    try {
        const { text, metadata } = req.body;
        
        if (!text) {
            return res.status(400).json({ error: "Text is required" });
        }
        
        // 1. Create embedding for the document
        const embedding = await createEmbedding(text);
        
        // 2. Store document with embedding and metadata
        storeDocument(text, embedding, metadata || {});
        
        res.json({ 
            message: "Document stored successfully",
            success: true 
        });
    } catch (error) {
        console.error("Upload error:", error);
        res.status(500).json({ error: error.message });
    }
}

// Answer a question using RAG
export async function askQuestion(req, res) {
    try {
        const { question } = req.body;
        
        if (!question) {
            return res.status(400).json({ error: "Question is required" });
        }

        // Initialize Google AI client at runtime (after env vars are loaded)
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        const model = genAI.getGenerativeModel({
            model: "gemini-2.5-flash"
        });
        
        // Step 1: Convert question to embedding
        const questionEmbedding = await createEmbedding(question);
        
        // Step 2: Retrieve all documents from vector store
        const documents = getAllDocuments();
        
        // If no documents, answer directly like Gemini
        if (documents.length === 0) {
            const result = await model.generateContent(question);
            const answer = result.response.text();
            
            return res.json({
                answer,
                sources: [],
                similarityScore: "0.000",
                documentsUsed: 0,
                mode: "general" // Indicates it's answering without knowledge base
            });
        }
        
        // Step 3: Calculate similarity scores for all documents
        const scoredDocuments = documents.map(doc => ({
            ...doc,
            score: cosineSimilarity(questionEmbedding, doc.embedding)
        }));
        
        // Step 4: Sort by similarity and get top 3 most relevant documents
        const topDocuments = scoredDocuments
            .sort((a, b) => b.score - a.score)
            .slice(0, 3);
        
        const highestScore = topDocuments[0].score;
        
        // Step 5: Decide whether to use knowledge base or answer directly
        // If similarity is low (< 0.4), answer the question directly without context
        const SIMILARITY_THRESHOLD = 0.4;
        
        let prompt;
        let mode = "general";
        
        if (highestScore >= SIMILARITY_THRESHOLD) {
            // Use knowledge base context
            mode = "rag";
            const context = topDocuments
                .map((doc, index) => `Document ${index + 1}:\n${doc.text}`)
                .join('\n\n');
            
            prompt = `You are a helpful AI assistant. Use the following context to answer the question.
        
Context:
${context}

Instructions:
- Provide a clear, concise, and accurate answer based on the context
- If the context doesn't contain enough information, you can use your general knowledge too
- Format your response in a friendly, conversational tone
- Be helpful and informative

Question: ${question}

Answer:`;
        } else {
            // Answer directly without knowledge base - just like Gemini
            prompt = question;
        }
        
        // Step 6: Generate answer using Gemini
        const result = await model.generateContent(prompt);
        const answer = result.response.text();
        
        // Step 7: Prepare sources for response (only if using knowledge base)
        const sources = highestScore >= SIMILARITY_THRESHOLD ? topDocuments.map(doc => ({
            text: doc.text.substring(0, 200) + (doc.text.length > 200 ? '...' : ''),
            score: doc.score.toFixed(3),
            metadata: doc.metadata
        })) : [];
        
        // Step 8: Return response with answer and sources
        res.json({
            answer,
            sources,
            similarityScore: highestScore.toFixed(3),
            documentsUsed: sources.length,
            mode // "rag" if using knowledge base, "general" if answering directly
        });
        
    } catch (error) {
        console.error("Ask question error:", error);
        res.status(500).json({ error: error.message });
    }
}