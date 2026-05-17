"""
Chat service for handling RAG-powered conversations.
"""
from typing import List, Optional
from sqlalchemy.orm import Session
from app.db.models import Conversation, Message
from app.services.vector_service import VectorService
from app.core.config import settings
import uuid


class ChatService:
    """
    Service for managing RAG-powered chat conversations.
    """
    
    def __init__(self, db: Session):
        self.db = db
        self.vector_service = VectorService(db)
    
    def create_conversation(self, user_id: Optional[str] = None, title: Optional[str] = None) -> str:
        """
        Create a new conversation.
        """
        conversation = Conversation(
            user_id=user_id,
            title=title or "New Conversation"
        )
        self.db.add(conversation)
        self.db.commit()
        self.db.refresh(conversation)
        return conversation.id
    
    def create_message(
        self,
        conversation_id: str,
        role: str,
        content: str,
        message_metadata: Optional[dict] = None
    ) -> str:
        """
        Create a message in a conversation.
        """
        message = Message(
            conversation_id=conversation_id,
            role=role,
            content=content,
            message_metadata=message_metadata
        )
        self.db.add(message)
        self.db.commit()
        self.db.refresh(message)
        return message.id
    
    def generate_response(
        self,
        conversation_id: Optional[str],
        user_message: str
    ) -> dict:
        """
        Generate a RAG-powered response using keyword matching.
        """
        # Create conversation if not provided
        if not conversation_id:
            conversation_id = self.create_conversation()
        
        # Save user message
        self.create_message(conversation_id, "user", user_message)
        
        # Retrieve relevant chunks using keyword matching
        retrieved_chunks = self.vector_service.search_similar(
            query=user_message,
            top_k=settings.TOP_K
        )
        
        # Generate response
        if not retrieved_chunks:
            answer = "I could not find relevant content in your uploaded documents. Please upload documents first to get grounded answers."
            citations = []
        else:
            # Build a simple answer from retrieved chunks
            answer = self._build_answer_from_chunks(user_message, retrieved_chunks)
            
            # Build citations
            citations = [
                {
                    "document_id": chunk["document_id"],
                    "document_title": chunk["document_title"],
                    "chunk_index": chunk["chunk_index"],
                    "content_preview": chunk["content"][:200] + "..." if len(chunk["content"]) > 200 else chunk["content"]
                }
                for chunk in retrieved_chunks
            ]
        
        # Save assistant message
        self.create_message(conversation_id, "assistant", answer)
        
        return {
            "conversation_id": conversation_id,
            "answer": answer,
            "citations": citations
        }
    
    def _build_answer_from_chunks(self, query: str, chunks: List[dict]) -> str:
        """
        Build a simple answer from retrieved chunks.
        For MVP, combines the most relevant chunks into a coherent response.
        """
        if not chunks:
            return "I could not find relevant content in your uploaded documents."
        
        # Combine top chunks
        relevant_content = "\n\n".join([
            f"From {chunk['document_title']}:\n{chunk['content']}"
            for chunk in chunks[:3]
        ])
        
        answer = f"Based on your uploaded documents, here are the most relevant excerpts:\n\n{relevant_content}\n\nThis is a simple keyword-based retrieval. For more sophisticated answers, the system will be enhanced with vector embeddings in the future."
        
        return answer
    
    def get_conversation(self, conversation_id: str) -> Optional[dict]:
        """
        Retrieve a conversation with all messages.
        """
        conversation = self.db.query(Conversation).filter(Conversation.id == conversation_id).first()
        if not conversation:
            return None
        
        messages = self.db.query(Message).filter(
            Message.conversation_id == conversation_id
        ).order_by(Message.created_at).all()
        
        return {
            "id": conversation.id,
            "title": conversation.title,
            "created_at": conversation.created_at.isoformat() if conversation.created_at else None,
            "messages": [
                {
                    "id": msg.id,
                    "role": msg.role,
                    "content": msg.content,
                    "created_at": msg.created_at.isoformat() if msg.created_at else None
                }
                for msg in messages
            ]
        }
    
    def list_conversations(self, user_id: Optional[str] = None) -> List[dict]:
        """
        List all conversations.
        """
        query = self.db.query(Conversation)
        
        if user_id:
            query = query.filter(Conversation.user_id == user_id)
        
        conversations = query.order_by(Conversation.created_at.desc()).all()
        
        return [
            {
                "id": conv.id,
                "title": conv.title,
                "created_at": conv.created_at.isoformat() if conv.created_at else None
            }
            for conv in conversations
        ]
