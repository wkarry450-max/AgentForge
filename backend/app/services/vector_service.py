"""
Vector service for handling embeddings and vector search.
For MVP, implements local retrieval using keyword matching.
"""
from typing import List, Optional, Dict
from sqlalchemy.orm import Session
from app.db.models import DocumentChunk, Document


class VectorService:
    """
    Service for managing vector embeddings and similarity search.
    For MVP, uses simple keyword matching instead of vector embeddings.
    """
    
    def __init__(self, db: Session):
        self.db = db
    
    async def store_embedding(
        self,
        chunk_id: str,
        embedding: List[float]
    ) -> bool:
        """
        Store an embedding for a document chunk.
        TODO: Implement actual embedding storage with pgvector
        """
        # TODO: Implement embedding storage logic
        return True
    
    async def search_similar(
        self,
        query: str,
        top_k: int = 5,
        filters: Optional[dict] = None
    ) -> List[dict]:
        """
        Search for similar document chunks using keyword matching.
        For MVP, uses simple keyword overlap scoring instead of vector similarity.
        """
        # Get all chunks from database
        chunks = self.db.query(DocumentChunk).all()
        
        if not chunks:
            return []
        
        # Score chunks based on keyword overlap
        scored_chunks = []
        query_lower = query.lower()
        query_words = set(query_lower.split())
        
        for chunk in chunks:
            # Get document info
            document = self.db.query(Document).filter(Document.id == chunk.document_id).first()
            if not document:
                continue
            
            # Calculate keyword overlap score
            content_lower = chunk.content.lower()
            content_words = set(content_lower.split())
            
            # Count matching words
            matches = len(query_words.intersection(content_words))
            
            if matches > 0:
                scored_chunks.append({
                    "chunk_id": chunk.id,
                    "document_id": chunk.document_id,
                    "document_title": document.title,
                    "chunk_index": chunk.chunk_index,
                    "content": chunk.content,
                    "score": matches
                })
        
        # Sort by score (descending) and return top_k
        scored_chunks.sort(key=lambda x: x["score"], reverse=True)
        return scored_chunks[:top_k]
    
    async def delete_embeddings(self, document_id: str) -> bool:
        """
        Delete all embeddings for a document.
        TODO: Implement actual embedding deletion
        """
        # TODO: Implement embedding deletion logic
        return True
