// Right now we are creating In-memory array
// Later we will replace it with Vector DB like Chroma, Pinecone

let documents = []

export function storeDocument(text, embedding, metadata = {}) {
    documents.push({
        text, 
        embedding,
        metadata,
        timestamp: new Date().toISOString()
    });
}

export function getAllDocuments() {
    return documents;
}

export function clearDocuments() {
    documents = [];
}

export function getDocumentCount() {
    return documents.length;
}