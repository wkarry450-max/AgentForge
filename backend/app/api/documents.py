from fastapi import APIRouter, UploadFile, File, Depends, HTTPException
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.services.document_service import DocumentService
from app.core.config import settings
import os
from pathlib import Path

router = APIRouter()


@router.post("/upload")
async def upload_document(file: UploadFile = File(...), db: Session = Depends(get_db)):
    """
    Upload a document for RAG processing.
    """
    # Validate file type
    file_extension = Path(file.filename).suffix.lower().lstrip('.')
    if file_extension not in ['pdf', 'txt', 'md', 'markdown']:
        raise HTTPException(status_code=400, detail="Unsupported file type. Supported types: pdf, txt, md, markdown")
    
    # Create upload directory if it doesn't exist
    upload_dir = Path(settings.UPLOAD_DIR)
    upload_dir.mkdir(parents=True, exist_ok=True)
    
    # Save file
    file_path = upload_dir / file.filename
    try:
        with open(file_path, "wb") as buffer:
            content = await file.read()
            buffer.write(content)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to save file: {str(e)}")
    
    # Process document
    document_service = DocumentService(db)
    try:
        result = document_service.upload_document(
            filename=file.filename,
            file_path=str(file_path),
            file_type=file_extension,
            file_size=len(content),
            mime_type=file.content_type
        )
        return result
    except Exception as e:
        # Clean up file if processing fails
        if file_path.exists():
            file_path.unlink()
        raise HTTPException(status_code=500, detail=f"Failed to process document: {str(e)}")


@router.get("/")
async def list_documents(db: Session = Depends(get_db)):
    """
    List all uploaded documents.
    """
    document_service = DocumentService(db)
    documents = document_service.list_documents()
    return {"documents": documents}


@router.get("/{document_id}")
async def get_document(document_id: str, db: Session = Depends(get_db)):
    """
    Get a specific document by ID.
    """
    document_service = DocumentService(db)
    document = document_service.get_document(document_id)
    if not document:
        raise HTTPException(status_code=404, detail="Document not found")
    return document


@router.delete("/{document_id}")
async def delete_document(document_id: str, db: Session = Depends(get_db)):
    """
    Delete a document by ID.
    """
    document_service = DocumentService(db)
    success = document_service.delete_document(document_id)
    if not success:
        raise HTTPException(status_code=404, detail="Document not found")
    return {"message": "Document deleted", "document_id": document_id}
