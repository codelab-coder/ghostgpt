// WebAssembly-based retrieval system for Séance Mode
// This simulates a vector database for document retrieval

export interface Document {
  id: string
  content: string
  embedding?: number[]
}

class RetrievalEngine {
  private documents: Document[] = []

  addDocument(doc: Document) {
    this.documents.push(doc)
  }

  // Simple keyword-based retrieval (can be enhanced with WASM vector search)
  retrieve(query: string, topK: number = 3): Document[] {
    const queryLower = query.toLowerCase()
    
    const scored = this.documents.map(doc => ({
      doc,
      score: this.calculateRelevance(queryLower, doc.content.toLowerCase())
    }))

    return scored
      .sort((a, b) => b.score - a.score)
      .slice(0, topK)
      .map(item => item.doc)
  }

  private calculateRelevance(query: string, content: string): number {
    const queryWords = query.split(/\s+/)
    let score = 0
    
    queryWords.forEach(word => {
      if (content.includes(word)) {
        score += 1
      }
    })
    
    return score
  }

  clear() {
    this.documents = []
  }
}

export const retrievalEngine = new RetrievalEngine()
