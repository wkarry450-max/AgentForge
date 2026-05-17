# Development Log

## 2026-05-17

### Added
- Complete project structure with backend and frontend directories
- Backend FastAPI application with main.py and CORS middleware
- Backend API routers: auth.py, documents.py, chat.py, agent_runs.py
- Backend core modules: config.py (environment-based settings), llm.py (LLM provider abstraction), embeddings.py (embedding provider abstraction), security.py (password hashing and JWT utilities)
- Backend database models: User, Document, DocumentChunk, Conversation, Message, Citation, AgentRun, AgentStep, ToolCall
- Backend database session setup with SQLAlchemy
- Backend services: document_service.py, vector_service.py, chat_service.py, agent_log_service.py
- Backend agent modules: orchestrator.py, planner.py, executor.py, prompts.py, schemas.py
- Backend tools: base.py (abstract tool class), retriever.py, analyzer.py, report_generator.py, calculator.py
- Backend utilities: file_parser.py, text_splitter.py
- Backend requirements.txt with all dependencies
- Backend Dockerfile for containerization
- Frontend Next.js pages: home, chat, documents, runs
- Frontend components: ChatBox, MessageList, DocumentUploader, DocumentList, AgentRunTimeline, CitationsPanel
- Frontend lib: api.ts (API client), types.ts (TypeScript definitions)
- Frontend package.json with dependencies
- Frontend Dockerfile for containerization
- Docker Compose configuration with PostgreSQL (pgvector), backend, and frontend services
- .env.example with all required environment variables
- .gitignore for Python, Node.js, and project-specific files
- Documentation: architecture.md, business-flow.md
- Documentation: windsurf-prompts.md with Prompt 001
- Documentation: ADR files 001-tech-stack.md, 002-agent-architecture.md, 003-rag-pipeline.md
- Comprehensive README.md with project overview, setup instructions, and roadmap

### Changed
- Fixed .gitignore to allow frontend/lib directory by making Python lib pattern more specific
- Switched to local-first development mode with SQLite as default database
- Removed Docker as a required dependency for local development
- Updated backend config.py to default to SQLite database
- Updated backend db/models.py to use SQLite-compatible types (String for UUID, JSON instead of JSONB, TEXT for embeddings)
- Updated backend db/session.py to include SQLite-specific connect_args
- Updated backend requirements.txt to remove psycopg2-binary dependency
- Updated README to prioritize local no-Docker setup instructions
- Updated docs/architecture.md to reflect SQLite local development and PostgreSQL+pgvector production upgrade path
- Updated docs/business-flow.md to remove Docker-specific references and clarify database compatibility
- Fixed missing imports in backend files (List, Optional, Dict from typing)
- Fixed mutable default values in Pydantic models using Field(default_factory=list)
- Fixed incorrect typing imports (dict -> Dict) in agent files
- Fixed SQLAlchemy Base import error by defining Base in session.py using declarative_base
- Created BaseWithTimestamps abstract base class in models.py for common fields
- Updated main.py to import Base from app.db.session for table creation
- Redesigned frontend UI from raw placeholders to modern SaaS-style interface
- Added Tailwind CSS configuration (tailwind.config.ts, postcss.config.js, globals.css)
- Created reusable frontend components (Button, Card, Badge, Navbar)
- Created global layout with navigation bar and updated footer text
- Redesigned home page with hero section, feature cards, and architecture preview
- Redesigned Chat page with sidebar, chat area, and citations panel
- Redesigned Documents page with upload card and document list
- Redesigned Agent Runs page with timeline-style execution logs
- Fixed frontend compile error by configuring @ path alias in tsconfig.json
- Implemented document upload flow with SQLite persistence
- Updated Document and DocumentChunk models to support file_type and nullable user_id for MVP
- Implemented text splitter for chunking documents with overlap
- Implemented file parser for PDF, TXT, and Markdown files using pypdf
- Implemented document service layer for business logic
- Implemented document API endpoints: POST /api/documents/upload, GET /api/documents, GET /api/documents/{id}, DELETE /api/documents/{id}
- Updated frontend lib/api.ts with document functions and proper TypeScript interfaces
- Updated frontend Documents page to connect to backend with upload, list, and delete functionality
- Created frontend .env.example with NEXT_PUBLIC_API_BASE_URL configuration
- Fixed SQLAlchemy reserved attribute error by renaming model metadata fields to safe names (user_metadata, document_metadata, chunk_metadata, conversation_metadata, message_metadata, citation_metadata, run_metadata) while keeping database column names as "metadata"
- Implemented basic document-grounded chat with keyword-based retrieval
- Implemented local retriever in vector_service.py using keyword overlap scoring
- Implemented chat service in chat_service.py with conversation handling and message persistence
- Implemented POST /api/chat endpoint with conversation creation and response generation
- Updated frontend chat page to connect to backend with real-time messaging and citation display
- Updated frontend lib/api.ts sendChatMessage function with proper TypeScript interfaces
- Fixed document delete button with confirmation dialog and loading state
- Updated CORS configuration in FastAPI to allow both localhost:3000 and 127.0.0.1:3000
- Updated README with detailed API key configuration documentation
- Updated README with PowerShell API testing examples

### Fixed
- Resolved gitignore conflict that was blocking frontend/lib directory creation

### Notes
- This is the initial project setup phase
- All implementations are placeholder/skeleton code
- RAG pipeline and Agent logic to be implemented in future phases
- Database now uses SQLite for local development with String-based UUIDs and JSON fields
- PostgreSQL + pgvector is documented as a future production upgrade path
- All TODO markers in code indicate where implementation is needed
