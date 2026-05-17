# Changelog

All notable changes to AgentForge will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Local no-Docker development mode
- SQLite as default database for local development
- SQLite-compatible database models (String-based UUIDs, JSON fields, TEXT for embeddings)
- SQLite-specific database session configuration
- Production upgrade path documentation for PostgreSQL + pgvector
- Tailwind CSS configuration for frontend
- Reusable frontend components (Button, Card, Badge, Navbar)
- Modern SaaS-style frontend UI with polished design
- Navigation bar and global layout
- Hero section, feature cards, and architecture preview on home page
- Sidebar-based Chat page layout with citations panel
- Document upload card and list view on Documents page
- Timeline-style execution logs on Agent Runs page
- Document upload flow with SQLite persistence
- Text splitter for chunking documents with configurable chunk size and overlap
- File parser for PDF, TXT, and Markdown files using pypdf
- Document service layer for business logic separation
- Document API endpoints: POST /api/documents/upload, GET /api/documents, GET /api/documents/{id}, DELETE /api/documents/{id}
- Frontend API helper functions for document management
- Frontend .env.example with NEXT_PUBLIC_API_BASE_URL configuration
- Basic document-grounded chat with keyword-based retrieval
- Local retriever using keyword overlap scoring for MVP
- Chat service with conversation handling and message persistence
- Chat API endpoints: POST /api/chat, GET /api/chat/conversations, GET /api/chat/conversations/{id}
- Frontend chat page with real-time messaging and citation display
- Citations display with document title, chunk index, and content preview
- Confirmation dialog for document deletion
- Loading state for document deletion
- PowerShell API testing examples in README
- Detailed API key configuration documentation in README

### Changed
- Switched from Docker-first to local-first development approach
- Updated backend config to default to SQLite database
- Updated database models to use SQLite-compatible types
- Removed psycopg2-binary from backend requirements
- Updated README to prioritize local development setup
- Updated architecture documentation to reflect SQLite local development
- Updated business flows to remove Docker-specific references
- Made Docker optional for future production deployment
- Redesigned frontend from raw placeholders to professional SaaS interface
- Updated footer text to reflect SQLite local development
- Fixed frontend compile error by configuring TypeScript path alias for @ imports
- Updated Document and DocumentChunk models to support file_type and nullable user_id for MVP
- Updated frontend Documents page to connect to backend with full CRUD functionality
- Fixed SQLAlchemy reserved attribute error by renaming model metadata fields to safe names
- Updated frontend chat page to connect to backend with message persistence and citations
- Updated frontend API helper with proper TypeScript interfaces for chat functionality
- Updated CORS configuration in FastAPI to allow both localhost:3000 and 127.0.0.1:3000
- Enhanced README with comprehensive environment variable documentation
- Enhanced README with Windows PowerShell API testing examples

### Removed
- Docker as a required dependency for local development
- PostgreSQL as a required dependency for local development

## [0.1.0] - 2026-05-17

### Added
- Initial project structure and scaffolding
- Backend FastAPI application with placeholder routers
- Backend database models with SQLAlchemy
- Backend service layer skeleton
- Backend agent orchestration framework
- Backend tool registry with placeholder tools
- Backend utility modules for file parsing and text splitting
- Frontend Next.js application with React
- Frontend pages for Chat, Documents, and Agent Runs
- Frontend components with placeholder implementations
- Frontend API client and TypeScript type definitions
- Docker Compose configuration
- PostgreSQL with pgvector setup
- Environment configuration system
- Comprehensive documentation
- Architecture Decision Records (ADRs)
- Development log and changelog
