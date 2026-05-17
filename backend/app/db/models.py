from sqlalchemy import Column, String, DateTime, Text, JSON, ForeignKey, Integer
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
import uuid
from app.db.session import Base


class BaseWithTimestamps(Base):
    """Base model with common fields"""
    __abstract__ = True
    # Note: Using String for UUID to support SQLite.
    # In production with PostgreSQL, this can be changed to UUID type.
    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())


class User(BaseWithTimestamps):
    __tablename__ = "users"
    
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    full_name = Column(String)
    # Note: Using JSON instead of JSONB for SQLite compatibility.
    # In production with PostgreSQL, this can be changed to JSONB.
    user_metadata = Column("metadata", JSON)
    
    # Relationships
    documents = relationship("Document", back_populates="owner")
    conversations = relationship("Conversation", back_populates="user")
    agent_runs = relationship("AgentRun", back_populates="user")


class Document(BaseWithTimestamps):
    __tablename__ = "documents"
    
    title = Column(String, nullable=False)
    filename = Column(String, nullable=False)
    file_type = Column(String, nullable=False)  # pdf, txt, md, etc.
    file_path = Column(String, nullable=False)
    file_size = Column(Integer)
    mime_type = Column(String)
    status = Column(String, default="pending")  # pending, processing, completed, failed
    document_metadata = Column("metadata", JSON)
    
    # Foreign keys - nullable for MVP
    owner_id = Column(String(36), ForeignKey("users.id"), nullable=True)
    
    # Relationships
    owner = relationship("User", back_populates="documents")
    chunks = relationship("DocumentChunk", back_populates="document", cascade="all, delete-orphan")


class DocumentChunk(BaseWithTimestamps):
    __tablename__ = "document_chunks"
    
    content = Column(Text, nullable=False)
    chunk_index = Column(Integer, nullable=False)
    # Note: Using TEXT for embeddings as a placeholder for SQLite compatibility.
    # In production with PostgreSQL + pgvector, this will be replaced with vector type.
    embedding = Column(Text)
    chunk_metadata = Column("metadata", JSON)
    
    # Foreign keys
    document_id = Column(String(36), ForeignKey("documents.id"), nullable=False)
    user_id = Column(String(36), ForeignKey("users.id"), nullable=True)  # nullable for MVP
    
    # Relationships
    document = relationship("Document", back_populates="chunks")


class Conversation(BaseWithTimestamps):
    __tablename__ = "conversations"
    
    title = Column(String)
    conversation_metadata = Column("metadata", JSON)
    
    # Foreign keys
    user_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    
    # Relationships
    user = relationship("User", back_populates="conversations")
    messages = relationship("Message", back_populates="conversation", cascade="all, delete-orphan")


class Message(BaseWithTimestamps):
    __tablename__ = "messages"
    
    role = Column(String, nullable=False)  # user, assistant, system
    content = Column(Text, nullable=False)
    message_metadata = Column("metadata", JSON)
    
    # Foreign keys
    conversation_id = Column(String(36), ForeignKey("conversations.id"), nullable=False)
    
    # Relationships
    conversation = relationship("Conversation", back_populates="messages")
    citations = relationship("Citation", back_populates="message", cascade="all, delete-orphan")


class Citation(BaseWithTimestamps):
    __tablename__ = "citations"
    
    text = Column(Text)
    chunk_id = Column(String(36), ForeignKey("document_chunks.id"))
    citation_metadata = Column("metadata", JSON)
    
    # Foreign keys
    message_id = Column(String(36), ForeignKey("messages.id"), nullable=False)
    
    # Relationships
    message = relationship("Message", back_populates="citations")


class AgentRun(BaseWithTimestamps):
    __tablename__ = "agent_runs"
    
    task = Column(Text, nullable=False)
    status = Column(String, default="pending")  # pending, running, completed, failed
    result = Column(JSON)
    error_message = Column(Text)
    run_metadata = Column("metadata", JSON)
    
    # Foreign keys
    user_id = Column(String(36), ForeignKey("users.id"), nullable=False)
    
    # Relationships
    user = relationship("User", back_populates="agent_runs")
    steps = relationship("AgentStep", back_populates="agent_run", cascade="all, delete-orphan")
    tool_calls = relationship("ToolCall", back_populates="agent_run", cascade="all, delete-orphan")


class AgentStep(BaseWithTimestamps):
    __tablename__ = "agent_steps"
    
    step_type = Column(String, nullable=False)  # planning, reasoning, execution, reflection
    description = Column(Text)
    input_data = Column(JSON)
    output_data = Column(JSON)
    step_order = Column(Integer, nullable=False)
    
    # Foreign keys
    agent_run_id = Column(String(36), ForeignKey("agent_runs.id"), nullable=False)
    
    # Relationships
    agent_run = relationship("AgentRun", back_populates="steps")


class ToolCall(BaseWithTimestamps):
    __tablename__ = "tool_calls"
    
    tool_name = Column(String, nullable=False)
    tool_input = Column(JSON)
    tool_output = Column(JSON)
    status = Column(String, default="pending")  # pending, running, completed, failed
    error_message = Column(Text)
    execution_time_ms = Column(Integer)
    
    # Foreign keys
    agent_run_id = Column(String(36), ForeignKey("agent_runs.id"), nullable=False)
    
    # Relationships
    agent_run = relationship("AgentRun", back_populates="tool_calls")
