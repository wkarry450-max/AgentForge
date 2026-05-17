# AgentForge: RAG-powered AI Agent Workspace

A full-stack AI Agent system for document analysis, research, and task execution using retrieval-augmented generation and intelligent tool orchestration.

## Overview

AgentForge is not just another chatbot. It's a sophisticated AI agent workspace that combines:

- **Document Intelligence**: Upload, parse, and analyze documents (PDF, DOCX, TXT)
- **RAG-Powered Q&A**: Ask questions and get accurate, citation-backed answers from your documents
- **Agent Orchestration**: Execute complex tasks through intelligent planning, reasoning, and tool use
- **Execution Logging**: Complete traceability of all agent operations for debugging and analysis
- **Modern Architecture**: Built with production-ready technologies and best practices

## Why AgentForge is Not Just a Chatbot

While traditional chatbots rely solely on pre-training data, AgentForge:

1. **Works with Your Data**: Upload your own documents and get answers based on your specific knowledge base
2. **Provides Citations**: Every response includes source citations, so you can verify information
3. **Executes Tasks**: Beyond answering questions, agents can perform complex multi-step operations
4. **Tracks Execution**: Complete logs of planning, reasoning, and tool execution for transparency
5. **Extensible Tools**: Easy to add new tools for document analysis, calculations, reporting, and more
6. **Agent Reasoning**: Uses planning-reasoning-execution-reflection loops for complex problem solving

## Key Features

### Document Management
- Upload PDF, DOCX, and TXT files
- Automatic text extraction and chunking
- Vector embeddings for semantic search
- Document status tracking and metadata

### RAG-Powered Chat
- Natural language queries against your documents
- Semantic similarity search (pgvector in production)
- Context-aware response generation
- Citation links to source documents
- Conversation history management

### Agent System
- Task planning and decomposition
- Tool orchestration and execution
- Execution logging and traceability
- Error handling and recovery
- Extensible tool registry

### Execution Logs
- Complete agent run history
- Step-by-step execution timeline
- Tool call details with inputs/outputs
- Status tracking and error messages
- Performance metrics

## Architecture

AgentForge follows a modern, modular architecture:

```
┌─────────────────────────────────────────────────────────────┐
│                      Frontend Layer                         │
│  Next.js + React + TypeScript + Tailwind CSS                │
└────────────────────┬────────────────────────────────────────┘
                     │ HTTP/REST
┌────────────────────┴────────────────────────────────────────┐
│                    Backend API Layer                        │
│            FastAPI + Pydantic + SQLAlchemy                  │
└────────────────────┬────────────────────────────────────────┘
                     │
┌────────────────────┴────────────────────────────────────────┐
│              Agent Orchestrator & Tools                     │
│  Planner → Executor → Tool Registry → Execution Logger       │
└────────────────────┬────────────────────────────────────────┘
                     │
┌────────────────────┴────────────────────────────────────────┐
│                    RAG Pipeline                              │
│  Parser → Splitter → Embeddings → Vector Search → Response  │
└────────────────────┬────────────────────────────────────────┘
                     │
┌────────────────────┴────────────────────────────────────────┐
│                    Data Layer                                │
│  Local: SQLite (development) | PostgreSQL + pgvector (production) │
└─────────────────────────────────────────────────────────────┘
```

For detailed architecture documentation, see [docs/architecture.md](docs/architecture.md).

## Tech Stack

### Frontend
- **Next.js 14**: React framework with App Router
- **React 18**: UI library with hooks
- **TypeScript**: Type safety
- **Tailwind CSS**: Utility-first styling

### Backend
- **Python 3.11**: Modern Python runtime
- **FastAPI**: Async web framework
- **SQLAlchemy**: ORM for database operations
- **Pydantic**: Data validation
- **SQLite**: Local development database
- **PostgreSQL + pgvector**: Production database (future upgrade)

For technology decisions, see [docs/decisions/001-tech-stack.md](docs/decisions/001-tech-stack.md).

## Local Setup

### Prerequisites
- Python 3.11+
- Node.js 18+
- npm
- OpenAI API key (optional for development)

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd AgentForge
```

2. **Configure environment variables**

Create backend/.env:

```env
DATABASE_URL=sqlite:///./agentforge.db
USE_SQLITE=true
OPENAI_API_KEY=your_api_key_here
OPENAI_BASE_URL=https://api.openai.com/v1
LLM_MODEL=gpt-4o-mini
EMBEDDING_MODEL=text-embedding-3-small
UPLOAD_DIR=storage/uploads
TOP_K=5
```

Create frontend/.env.local:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

**Important:**
- If `OPENAI_API_KEY` is missing, the app will use fallback/mock responses for local development
- After editing `.env`, restart the backend server for changes to take effect

3. **Backend Setup**

On Windows PowerShell:
```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

If activation is blocked by execution policy:
```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\.venv\Scripts\Activate.ps1
```

On macOS/Linux:
```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

4. **Frontend Setup**

Open a new terminal:
```bash
cd frontend
npm install
npm run dev
```

5. **Access the application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Documentation: http://localhost:8000/docs

### API Testing with PowerShell

You can test the API using PowerShell on Windows:

**List documents:**
```powershell
Invoke-RestMethod http://localhost:8000/api/documents/
```

**Get a specific document:**
```powershell
Invoke-RestMethod http://localhost:8000/api/documents/{document_id}
```

**Delete a document:**
```powershell
Invoke-RestMethod -Method Delete http://localhost:8000/api/documents/{document_id}
```

**Send a chat message:**
```powershell
$body = @{
  message = "What is this document about?"
} | ConvertTo-Json

Invoke-RestMethod -Method Post -Body $body -ContentType "application/json" http://localhost:8000/api/chat/
```

### Production Deployment (Future)

For production deployment, the project can be upgraded to use PostgreSQL with pgvector for vector similarity search. This requires:
- PostgreSQL database with pgvector extension
- Update DATABASE_URL in environment variables
- Update database models to use PostgreSQL-specific types (UUID, JSONB, vector)

See [docs/architecture.md](docs/architecture.md) for production architecture details.

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DATABASE_URL` | Database connection string | `sqlite:///./agentforge.db` |
| `USE_SQLITE` | Use SQLite instead of PostgreSQL | `true` |
| `OPENAI_API_KEY` | OpenAI API key | Optional for development |
| `OPENAI_BASE_URL` | Custom OpenAI base URL | Optional |
| `LLM_MODEL` | LLM model name | `gpt-4` |
| `EMBEDDING_MODEL` | Embedding model name | `text-embedding-3-small` |
| `UPLOAD_DIR` | Document upload directory | `storage/uploads` |
| `TOP_K` | Number of chunks to retrieve | `5` |

## Documentation Structure

```
docs/
├── architecture.md          # System architecture overview
├── business-flow.md         # Business flow documentation
├── development-log.md       # Development history
├── changelog.md            # Version changelog
├── prompts/
│   └── windsurf-prompts.md # AI assistant prompts
└── decisions/
    ├── 001-tech-stack.md   # Technology stack decisions
    ├── 002-agent-architecture.md  # Agent architecture decisions
    └── 003-rag-pipeline.md # RAG pipeline decisions
```

## Project Status

**Current Phase: Project Initialization**

This is the initial setup phase. The project structure is complete with:
- ✅ Backend FastAPI skeleton
- ✅ Frontend Next.js skeleton
- ✅ Database models (SQLite-compatible)
- ✅ Local development setup
- ✅ Documentation system
- ✅ Architecture Decision Records

**To be implemented in future phases:**
- RAG pipeline (document parsing, embedding, vector search)
- Agent orchestration (planning, execution, tool calling)
- Authentication and authorization
- Advanced error handling and retry logic
- Performance optimization
- Testing suite
- PostgreSQL + pgvector production upgrade

## Future Roadmap

### Phase 2: RAG Implementation
- Document parsing (PDF, DOCX, TXT)
- Text chunking with overlap
- OpenAI embedding integration
- Vector similarity search (SQLite-compatible, PostgreSQL+pgvector in production)
- Citation generation

### Phase 3: Agent System
- Agent orchestrator implementation
- Task planning with LLM
- Tool execution framework
- Execution logging
- Error handling and recovery

### Phase 4: Enhancements
- User authentication
- Multi-document analysis
- Advanced retrieval strategies
- Performance optimization
- Comprehensive testing

### Phase 5: Production Upgrade
- PostgreSQL + pgvector migration
- Deployment configuration
- Monitoring and logging
- Security hardening
- Scalability improvements

## Interview Talking Points

### Architecture
- **Microservices-inspired**: Separation of frontend, backend, and database layers
- **Provider abstraction**: Easy to switch between AI providers (OpenAI, Anthropic, etc.)
- **Modular design**: Each component (parser, splitter, embedder, retriever) is independent
- **Extensibility**: Tool registry allows adding new capabilities without core changes

### Technical Decisions
- **SQLite for local development**: Zero-setup database for easy local development
- **PostgreSQL + pgvector for production**: Scalable vector search for production deployment
- **FastAPI over Flask/Django**: Async support, automatic docs, better performance
- **Next.js over React SPA**: Server-side rendering, API routes, better SEO
- **SQLAlchemy ORM**: Type safety, migrations, database agnostic

### Engineering Practices
- **Type safety**: TypeScript frontend, Pydantic backend, end-to-end type checking
- **Async/await**: Non-blocking I/O for better performance
- **Local-first development**: SQLite for zero-setup local development
- **Documentation**: Architecture Decision Records, comprehensive docs
- **Logging**: Complete execution traceability for debugging

### Problem Solving
- **RAG challenges**: Chunking strategies, embedding quality, retrieval precision
- **Agent complexity**: Planning, tool selection, error recovery
- **Scalability**: Vector search optimization, database indexing, caching
- **User experience**: Citation transparency, execution visibility

## Contributing

This is a portfolio project. Contributions are not currently accepted, but feedback is welcome.

## License

MIT License - See LICENSE file for details

## Contact

For questions or feedback, please open an issue in the repository.

---

Built with ❤️ for demonstrating full-stack AI engineering capabilities.
