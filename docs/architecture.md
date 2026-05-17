# AgentForge Architecture

## Overview

AgentForge is a full-stack AI Agent system built with a modern microservices-inspired architecture. The system is designed to support document upload, RAG-based question answering, AI Agent orchestration, tool calling, execution logs, and a clean web interface.

## Architecture Layers

### 1. Frontend Layer

**Technology:** Next.js, React, TypeScript, Tailwind CSS

The frontend layer provides a clean, modern web interface for users to interact with the system. It consists of:

- **Pages:** Home, Chat, Documents, Agent Runs
- **Components:** ChatBox, MessageList, DocumentUploader, DocumentList, AgentRunTimeline, CitationsPanel
- **API Client:** TypeScript-based API client for backend communication
- **Type Definitions:** Shared TypeScript types for type safety across the application

The frontend is designed to be responsive and provides a product-like user experience.

### 2. Backend API Layer

**Technology:** FastAPI, Python, Pydantic

The backend API layer exposes RESTful endpoints for all system operations. It is organized into:

- **Routers:** Document management, chat, agent runs, authentication
- **Services:** Business logic layer that keeps routes clean
- **Core:** Configuration, LLM provider abstraction, embedding provider abstraction, security utilities

The API layer follows best practices with:
- Pydantic models for request/response validation
- Dependency injection for database sessions
- CORS middleware for frontend integration
- Health check endpoints

### 3. Agent Orchestrator

**Technology:** Python, Custom Agent Framework

The Agent Orchestrator is the core intelligence layer that coordinates agent execution:

- **Orchestrator:** Main coordinator that manages agent lifecycle
- **Planner:** Breaks down complex tasks into executable steps
- **Executor:** Executes planned steps and manages tool calls
- **Prompts:** Centralized prompt templates for agent interactions
- **Schemas:** Pydantic models for agent-related data structures

The orchestrator follows a planning-reasoning-execution-reflection loop for complex task handling.

### 4. Tool Registry

**Technology:** Python, Abstract Base Classes

The Tool Registry provides a extensible framework for agent tools:

- **Base Tool:** Abstract base class defining the tool interface
- **Retriever Tool:** RAG-based document retrieval using vector search
- **Analyzer Tool:** Document analysis and insight extraction
- **Report Generator Tool:** Structured report generation
- **Calculator Tool:** Mathematical operations

Tools can be easily added by extending the BaseTool class and registering with the orchestrator.

### 5. RAG Pipeline

**Technology:** SQLite (local), PostgreSQL with pgvector (production), OpenAI Embeddings

The RAG (Retrieval-Augmented Generation) pipeline enables intelligent document-based question answering:

- **Document Parser:** Extracts text from PDF, DOCX, and TXT files
- **Text Splitter:** Chunks documents into optimal sizes for embedding
- **Embedding Provider:** Generates vector embeddings using OpenAI
- **Vector Service:** Manages embeddings and similarity search (SQLite-compatible for local, pgvector for production)
- **Chat Service:** Coordinates retrieval and response generation

The pipeline ensures accurate, citation-backed responses to user queries.

### 6. Data Layer

**Technology:** SQLAlchemy, SQLite (local), PostgreSQL with pgvector (production)

The data layer provides persistent storage for all system entities:

- **User:** User accounts and authentication
- **Document:** Uploaded documents and metadata
- **DocumentChunk:** Text chunks with embeddings
- **Conversation:** Chat conversations
- **Message:** Individual messages in conversations
- **Citation:** Source citations for responses
- **AgentRun:** Agent execution records
- **AgentStep:** Individual steps in agent execution
- **ToolCall:** Tool execution records

All models use UUID primary keys (stored as String for SQLite compatibility) and include created_at/updated_at timestamps. For local development, SQLite is used with JSON fields instead of JSONB. For production, PostgreSQL with pgvector provides enhanced vector search capabilities.

### 7. Execution Logs

**Technology:** SQLite (local), PostgreSQL (production), Agent Log Service

The execution logging system provides complete traceability of agent operations:

- **Agent Runs:** Complete execution history
- **Steps:** Planning, reasoning, execution, and reflection steps
- **Tool Calls:** Detailed tool execution records with inputs/outputs
- **Status Tracking:** Real-time status updates for all operations

Logs are queryable and provide insights into agent behavior and performance.

### 8. Provider Abstraction

**Technology:** Abstract Classes, OpenAI API

The provider abstraction layer enables flexibility in AI model selection:

- **LLM Provider:** Abstract interface for language model interactions
- **Embedding Provider:** Abstract interface for embedding generation
- **Configuration:** Environment-based configuration for easy provider switching

This design allows easy switching between OpenAI, Anthropic, or other providers in the future.

## Technology Rationale

See [docs/decisions/001-tech-stack.md](decisions/001-tech-stack.md) for detailed technology decisions.

## Data Flow

1. **Document Upload:** User uploads document → Frontend → Backend API → Document Service → Storage → Parser → Splitter → Embedder → Vector Store
2. **Chat Query:** User asks question → Frontend → Backend API → Chat Service → Retriever → LLM → Response with Citations → Frontend
3. **Agent Task:** User submits task → Frontend → Backend API → Agent Orchestrator → Planner → Executor → Tools → Logging → Response → Frontend

## Security Considerations

- Environment-based configuration for secrets
- Password hashing with bcrypt
- JWT-based authentication (placeholder)
- CORS configuration for frontend-backend communication
- SQL injection prevention via SQLAlchemy ORM
- File upload validation and sanitization (to be implemented)

## Scalability Considerations

- Stateless API design
- Database connection pooling
- Async/await for I/O operations
- Separation of concerns for easy horizontal scaling
- Vector search optimization (SQLite-compatible for local, pgvector indexes for production)
- Production upgrade path to PostgreSQL + pgvector for enhanced scalability
