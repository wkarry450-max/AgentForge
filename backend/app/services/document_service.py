"""
Document service for handling document upload, parsing, and management.
"""
from typing import List, Optional
from sqlalchemy.orm import Session
from app.db.models import Document, DocumentChunk
from app.utils.file_parser import parse_file
from app.utils.text_splitter import split_text
import os


class DocumentService:
    """
    Service for managing documents in the RAG system.
    """
    
    def __init__(self, db: Session):
        self.db = db
    
    def upload_document(
        self,
        filename: str,
        file_path: str,
        file_type: str,
        owner_id: Optional[str] = None,
        file_size: Optional[int] = None,
        mime_type: Optional[str] = None
    ) -> dict:
        """
        Upload and process a document.
        
        Args:
            filename: Name of the file
            file_path: Path to the saved file
            file_type: Type of file (pdf, txt, md, markdown)
            owner_id: Optional user ID for MVP
            file_size: Size of file in bytes
            mime_type: MIME type of the file
            
        Returns:
            Dictionary with document_id, title, file_type, status, chunk_count
        """
        try:
            # Parse text from file
            text = parse_file(file_path, file_type)
            
            # Create document record
            document = Document(
                title=filename,
                filename=filename,
                file_type=file_type,
                file_path=file_path,
                file_size=file_size,
                mime_type=mime_type,
                status="completed",
                owner_id=owner_id
            )
            
            self.db.add(document)
            self.db.commit()
            self.db.refresh(document)
            
            # Split text into chunks
            chunks = split_text(text, chunk_size=1000, overlap=150)
            
            # Save chunks
            for idx, chunk_text in enumerate(chunks):
                chunk = DocumentChunk(
                    document_id=document.id,
                    user_id=owner_id,
                    chunk_index=idx,
                    content=chunk_text,
                    embedding=None  # No embeddings yet for MVP
                )
                self.db.add(chunk)
            
            self.db.commit()
            
            return {
                "document_id": document.id,
                "title": document.title,
                "file_type": document.file_type,
                "status": document.status,
                "chunk_count": len(chunks)
            }
        except Exception as e:
            self.db.rollback()
            raise e
    
    def get_document(self, document_id: str) -> Optional[dict]:
        """
        Retrieve a document by ID.
        
        Args:
            document_id: ID of the document
            
        Returns:
            Dictionary with document metadata and chunk count
        """
        document = self.db.query(Document).filter(Document.id == document_id).first()
        if not document:
            return None
        
        chunk_count = self.db.query(DocumentChunk).filter(
            DocumentChunk.document_id == document_id
        ).count()
        
        return {
            "id": document.id,
            "title": document.title,
            "filename": document.filename,
            "file_type": document.file_type,
            "file_path": document.file_path,
            "file_size": document.file_size,
            "mime_type": document.mime_type,
            "status": document.status,
            "created_at": document.created_at.isoformat() if document.created_at else None,
            "chunk_count": chunk_count
        }
    
    def list_documents(self, owner_id: Optional[str] = None) -> List[dict]:
        """
        List all documents.
        
        Args:
            owner_id: Optional user ID filter (for MVP, returns all if None)
            
        Returns:
            List of document dictionaries
        """
        query = self.db.query(Document)
        
        if owner_id:
            query = query.filter(Document.owner_id == owner_id)
        
        documents = query.order_by(Document.created_at.desc()).all()
        
        return [
            {
                "id": doc.id,
                "title": doc.title,
                "filename": doc.filename,
                "file_type": doc.file_type,
                "file_size": doc.file_size,
                "status": doc.status,
                "created_at": doc.created_at.isoformat() if doc.created_at else None
            }
            for doc in documents
        ]
    
    def delete_document(self, document_id: str) -> bool:
        """
        Delete a document and its chunks.
        
        Args:
            document_id: ID of the document to delete
            
        Returns:
            True if successful
        """
        document = self.db.query(Document).filter(Document.id == document_id).first()
        if not document:
            return False
        
        # Delete file from disk if it exists
        if document.file_path and os.path.exists(document.file_path):
            try:
                os.remove(document.file_path)
            except Exception:
                pass  # Continue even if file deletion fails
        
        # Delete document (chunks are cascaded)
        self.db.delete(document)
        self.db.commit()
        
        return True
