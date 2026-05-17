# Windsurf Prompts

## Prompt 001: Project Initialization

### Goal
Initialize the AgentForge project structure.

### Prompt
You are a senior full-stack AI engineer. Help me initialize a production-style portfolio project.

Project name:
AgentForge

Full title:
AgentForge: RAG-powered AI Agent Workspace

Project goal:
Build a full-stack AI Agent system for portfolio and job applications. The system will support document upload, RAG-based question answering, AI Agent orchestration, tool calling, execution logs, and a clean web interface.

Important:
For this first step, only initialize the project structure, documentation system, Docker setup, backend skeleton, frontend skeleton, and database model files. Do not implement the full RAG pipeline or Agent logic yet.

Tech stack:
Frontend:
- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui compatible structure

Backend:
- Python
- FastAPI
- SQLAlchemy
- Pydantic
- PostgreSQL
- pgvector

Infrastructure:
- Docker Compose
- PostgreSQL with pgvector
- Local file storage
- .env.example

Create this project structure:

agentforge/
  backend/
    app/
      main.py

      api/
        __init__.py
        auth.py
        documents.py
        chat.py
        agent_runs.py

      core/
        __init__.py
        config.py
        llm.py
        embeddings.py
        security.py

      db/
        __init__.py
        session.py
        models.py
        migrations/

      services/
        __init__.py
        document_service.py
        vector_service.py
        chat_service.py
        agent_log_service.py

      agent/
        __init__.py
        orchestrator.py
        planner.py
        executor.py
        prompts.py
        schemas.py

      tools/
        __init__.py
        base.py
        retriever.py
        analyzer.py
        report_generator.py
        calculator.py

      utils/
        __init__.py
        file_parser.py
        text_splitter.py

    tests/
    requirements.txt
    Dockerfile

  frontend/
    app/
      page.tsx
      chat/page.tsx
      documents/page.tsx
      runs/page.tsx

    components/
      ChatBox.tsx
      MessageList.tsx
      DocumentUploader.tsx
      DocumentList.tsx
      AgentRunTimeline.tsx
      CitationsPanel.tsx

    lib/
      api.ts
      types.ts

    package.json
    Dockerfile

  docs/
    architecture.md
    business-flow.md
    development-log.md
    changelog.md
    prompts/
      windsurf-prompts.md
    decisions/
      001-tech-stack.md
      002-agent-architecture.md
      003-rag-pipeline.md

  storage/
    uploads/

  docker-compose.yml
  .env.example
  README.md
  .gitignore

Backend requirements:
1. Create a minimal FastAPI app in backend/app/main.py.
2. Add placeholder routers for:
   - /api/documents
   - /api/chat
   - /api/agent
3. Add SQLAlchemy model skeletons for:
   - User
   - Document
   - DocumentChunk
   - Conversation
   - Message
   - AgentRun
   - ToolCall
4. Use UUID primary keys.
5. Use JSONB fields where appropriate.
6. Prepare pgvector usage for DocumentChunk.embedding, but do not implement vector search yet.
7. Add config loading from environment variables.
8. Add database session setup.
9. Keep business logic out of route files.

Frontend requirements:
1. Create basic Next.js pages:
   - Home
   - Chat
   - Documents
   - Agent Runs
2. Create placeholder components:
   - ChatBox
   - MessageList
   - DocumentUploader
   - DocumentList
   - AgentRunTimeline
   - CitationsPanel
3. Keep the UI clean and product-like.
4. The home page should introduce AgentForge and link to the main pages.

Docker requirements:
1. Create docker-compose.yml with:
   - postgres using pgvector
   - backend
   - frontend
2. Add backend Dockerfile.
3. Add frontend Dockerfile.
4. Add .env.example with:
   DATABASE_URL=
   OPENAI_API_KEY=
   OPENAI_BASE_URL=
   LLM_MODEL=
   EMBEDDING_MODEL=
   UPLOAD_DIR=storage/uploads
   TOP_K=5

Documentation requirements:
Create the docs system as part of the project.

1. docs/architecture.md
Document the intended architecture:
- Frontend layer
- Backend API layer
- Agent Orchestrator
- Tool Registry
- RAG pipeline
- Data layer
- Execution logs
- Provider abstraction

2. docs/business-flow.md
Document the intended business flows:
- Document upload flow
- Document parsing and chunking flow
- Embedding and vector storage flow
- RAG chat flow
- Agent task execution flow
- Tool calling flow
- Agent run logging flow
- Citation generation flow

3. docs/development-log.md
Create a development log and add the first entry for project initialization.

Use this format:

# Development Log

## YYYY-MM-DD

### Added
- ...

### Changed
- ...

### Fixed
- ...

### Notes
- ...

4. docs/changelog.md
Create an initial changelog.

5. docs/prompts/windsurf-prompts.md
Record this prompt as Prompt 001: Project Initialization.

Use this format:

# Windsurf Prompts

## Prompt 001: Project Initialization

### Goal
Initialize the AgentForge project structure.

### Prompt
[paste this full prompt here]

### Result
- Created project skeleton
- Added backend and frontend structure
- Added Docker Compose
- Added documentation system

6. docs/decisions/
Create initial ADR files:

001-tech-stack.md
Explain why the project uses Next.js, FastAPI, PostgreSQL, pgvector, and provider abstractions.

002-agent-architecture.md
Explain why the project will use Agent Orchestrator, Intent Classifier, Planner, Executor, Tool Registry, and Tool Calls.

003-rag-pipeline.md
Explain why the project will use document parsing, chunking, embeddings, vector search, citations, and retrieval-based answer generation.

README requirements:
Create a professional README with:
- Project overview
- Why AgentForge is not just a chatbot
- Key features
- Intended architecture
- Tech stack
- Local setup
- Environment variables
- Documentation structure
- Future roadmap
- Interview talking points

Important rules:
1. Do not hardcode secrets.
2. Do not implement full AI logic in this step.
3. Keep the project modular and interview-friendly.
4. Add useful placeholder code where implementation will come later.
5. After making changes, update:
   - docs/development-log.md
   - docs/changelog.md
   - docs/prompts/windsurf-prompts.md

### Result
- Created project skeleton with complete directory structure
- Added backend FastAPI application with placeholder routers and models
- Added backend services, agent framework, tools, and utilities
- Added frontend Next.js application with pages and components
- Added Docker Compose configuration with PostgreSQL (pgvector)
- Added comprehensive documentation system
- Added Architecture Decision Records (ADRs)
- Added professional README with project overview and setup instructions

## Prompt 002: Local-First Development Mode

### Goal
Update AgentForge to fully support local development without Docker, using SQLite as the default database.

### Prompt
Update AgentForge to fully support local development without Docker.

Current situation:
I cannot use Docker on my Windows machine, and I do not want Docker to be required for this project. The project should run locally with Python, Node.js, npm, FastAPI, Next.js, SQLAlchemy, and SQLite.

Important:
Do not make Docker required anywhere.
Docker support can be removed or moved to optional future work.
The project should be fully usable without Docker.

Project direction:
AgentForge should use SQLite as the default local development database.
PostgreSQL + pgvector can be documented as a future production-like upgrade, but it should not block local development.

Requirements:

1. Remove Docker as a required dependency.
   - Do not require docker-compose for startup.
   - README should prioritize non-Docker startup.
   - Docker files can be deleted or kept only as optional future files, but they must not be required.

2. Use SQLite as the default database.
   Update .env.example:

   DATABASE_URL=sqlite:///./agentforge.db
   USE_SQLITE=true

   OPENAI_API_KEY=
   OPENAI_BASE_URL=
   LLM_MODEL=
   EMBEDDING_MODEL=
   UPLOAD_DIR=storage/uploads
   TOP_K=5

3. Update backend configuration:
   - Read DATABASE_URL from environment variables.
   - Default to sqlite:///./agentforge.db if DATABASE_URL is not set.
   - Configure SQLAlchemy correctly for SQLite.
   - Use connect_args={"check_same_thread": False} for SQLite.

4. Update SQLAlchemy models:
   - The app must start and create tables successfully with SQLite.
   - Do not use PostgreSQL-only column types as required types.
   - Replace JSONB with SQLAlchemy JSON for local compatibility.
   - For embeddings, use JSON or TEXT as the default SQLite-compatible storage.
   - Add comments or documentation explaining that PostgreSQL + pgvector can replace this in production.

5. Add database initialization:
   - On FastAPI startup, create all tables automatically in local development mode.
   - The backend should start without PostgreSQL or Docker.

6. Update backend startup instructions.

   Backend startup on Windows PowerShell:

   cd backend
   python -m venv .venv
   .\.venv\Scripts\Activate.ps1
   pip install -r requirements.txt
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

   If activation is blocked:

   Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
   .\.venv\Scripts\Activate.ps1

7. Update frontend startup instructions.

   Frontend startup:

   cd frontend
   npm install
   npm run dev

8. Update README:
   - Remove Docker-first setup.
   - Make local no-Docker startup the main setup path.
   - Explain that SQLite is used for local development.
   - Explain that PostgreSQL + pgvector is a future production upgrade.
   - Keep the project positioned as an AI Agent portfolio project.

9. Update docs/architecture.md:
   - Replace Docker/PostgreSQL-required architecture with local-first architecture.
   - Data layer should say:
     Local: SQLite
     Future production: PostgreSQL + pgvector

10. Update docs/business-flow.md:
    - Keep the same business flows.
    - Make sure no flow requires Docker.

11. Update docs/development-log.md:
    Add an entry explaining:
    - Switched to local-first development mode
    - Removed Docker as a required dependency
    - SQLite is now the default database

12. Update docs/changelog.md:
    Add:
    - Local no-Docker development mode
    - SQLite default database support

13. Update docs/prompts/windsurf-prompts.md:
    Record this prompt as the next prompt.

14. Important technical rule:
    After this change, I should be able to run the project with only:

    Backend:
    cd backend
    python -m venv .venv
    .\.venv\Scripts\Activate.ps1
    pip install -r requirements.txt
    uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

    Frontend:
    cd frontend
    npm install
    npm run dev

15. Do not implement the full RAG pipeline yet unless the skeleton already requires small compatibility fixes.
    Focus on making the project run locally without Docker.

### Result
- Switched project to local-first development mode
- Updated .env.example to use SQLite as default database
- Updated backend config.py to default to SQLite
- Updated database models to use SQLite-compatible types (String for UUID, JSON instead of JSONB, TEXT for embeddings)
- Updated database session.py to include SQLite-specific connect_args
- Removed psycopg2-binary from requirements.txt
- Updated README to prioritize local no-Docker setup
- Updated architecture documentation to reflect SQLite local development and PostgreSQL+pgvector production path
- Updated business flows to remove Docker-specific references
- Updated development log and changelog with changes
- Project now runs locally without Docker requirement

## Prompt 003: Fix Backend Startup Error

### Goal
Fix the backend startup error caused by missing imports in the chat.py file and ensure all backend files have proper typing imports.

### Prompt
Fix the backend startup error in AgentForge.

Current error:
NameError: name 'List' is not defined

File:
backend/app/api/chat.py

Cause:
The ChatResponse model uses List[dict] but List was not imported.

Requirements:
1. Import List from typing in backend/app/api/chat.py.
2. If there are other files using List, Optional, Dict, Any, or UUID without imports, fix them too.
3. Replace mutable default values like [] with Field(default_factory=list) in Pydantic models.
4. Make sure the backend can start with:
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
5. Update docs/development-log.md with this bug fix.
6. Update docs/prompts/windsurf-prompts.md and record this as the next prompt.

### Result
- Fixed missing imports in backend/app/api/chat.py (added List, Optional from typing and Field from pydantic)
- Fixed incorrect typing imports in backend/app/agent/orchestrator.py (dict -> Dict)
- Fixed missing Dict import in backend/app/agent/executor.py
- Fixed missing Dict import in backend/app/agent/planner.py
- Replaced mutable default value in ChatResponse model using Field(default_factory=list)
- Updated Optional type hint in ChatRequest model
- Backend now starts successfully without import errors

## Prompt 004: Fix SQLAlchemy Base Import Error

### Goal
Fix the SQLAlchemy Base import error in AgentForge by properly defining the declarative base in session.py and ensuring correct imports across all files.

### Prompt
Fix the SQLAlchemy Base import error in AgentForge.

Current error:
ImportError: cannot import name 'Base' from 'app.db.session'

Files involved:
- backend/app/db/models.py
- backend/app/db/session.py
- backend/app/main.py

Requirements:

1. Define SQLAlchemy Base in backend/app/db/session.py:

from sqlalchemy.orm import declarative_base

Base = declarative_base()

2. Make sure backend/app/db/models.py imports Base from app.db.session:

from app.db.session import Base

3. Make sure backend/app/main.py imports both:
- Base from app.db.session
- engine from app.db.session

Then create tables on startup for local SQLite development:

Base.metadata.create_all(bind=engine)

4. Make sure there is no duplicate Base definition in models.py.

5. Make sure the backend can start with:

uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

6. Also scan for similar missing imports in backend/app and fix them.

7. Update docs/development-log.md with this bug fix.

8. Update docs/prompts/windsurf-prompts.md and record this as the next prompt.

### Result
- Defined SQLAlchemy Base in backend/app/db/session.py using declarative_base
- Removed duplicate Base class definition from backend/app/db/models.py
- Created BaseWithTimestamps abstract base class in models.py for common fields (id, created_at, updated_at)
- Updated all model classes (User, Document, DocumentChunk, Conversation, Message, Citation, AgentRun, AgentStep, ToolCall) to inherit from BaseWithTimestamps
- Updated backend/app/main.py to import Base from app.db.session instead of app.db.models
- Verified all app imports are correct
- Backend now starts successfully and creates SQLite database tables on startup

## Prompt 005: Frontend UI Polish

### Goal
Improve the AgentForge frontend UI and make it look like a modern AI SaaS product.

### Prompt
Improve the AgentForge frontend UI and make it look like a modern AI SaaS product.

Current issue:
The homepage is too plain. It looks like raw HTML with default browser styles.

Goal:
Create a polished, modern, professional landing page and layout for AgentForge.

Requirements:

1. Use Tailwind CSS properly.
   Make sure Tailwind is configured and working in the Next.js app.
   If Tailwind config is missing or broken, fix it.

2. Create a global layout with:
   - Clean white/light background
   - Top navigation bar
   - AgentForge logo text
   - Navigation links:
     - Chat
     - Documents
     - Agent Runs
   - Main content container
   - Consistent spacing and typography

3. Redesign the home page.

Home page should include:

Hero section:
- Title:
  AgentForge
- Subtitle:
  RAG-powered AI Agent Workspace
- Description:
  Upload documents, ask questions, and let an AI Agent retrieve knowledge, call tools, and generate structured answers with execution logs.
- Primary button:
  Start Chat
- Secondary button:
  Upload Documents

Feature cards:
Create 3 cards:
- Document-grounded RAG
  Explain that answers are grounded in uploaded documents with citations.
- Tool-calling Agent
  Explain that the Agent can plan steps and call tools.
- Execution Logs
  Explain that every Agent run records steps, tool calls, latency, and status.

Architecture preview section:
Show a simple flow:
Documents → Chunks → Embeddings → Retriever → Agent → Final Answer

4. Redesign the Chat page placeholder.
It should look like a real AI chat workspace:
- Left sidebar for conversations
- Center chat area
- Right panel for citations or agent steps
- Input box at bottom
- Placeholder messages

5. Redesign the Documents page placeholder.
It should include:
- Upload card
- Document list table/card area
- Empty state
- Status badges

6. Redesign the Agent Runs page placeholder.
It should include:
- Run cards or table
- Status badges
- Timeline-style placeholder
- Tool call steps

7. Use reusable components where appropriate:
- Button
- Card
- Badge
- PageHeader
- Navbar
- EmptyState

8. Keep it simple.
Do not add complicated dependencies unless necessary.
Tailwind CSS is enough.

9. Make the UI responsive and clean.
Use max-width containers, rounded cards, borders, subtle shadows, and good spacing.

10. Update the footer text.
Do not say "Built with PostgreSQL and pgvector" as the current local version uses SQLite.
Use:
Built with Next.js, FastAPI, SQLAlchemy, and SQLite for local development.

11. Update docs/development-log.md:
Add an entry explaining that the frontend UI was redesigned from raw placeholders into a modern SaaS-style interface.

12. Update docs/changelog.md:
Add a frontend UI polish entry.

13. Update docs/prompts/windsurf-prompts.md:
Record this prompt as the next prompt.

Important:
Do not change backend logic in this step.
Focus only on frontend UI and documentation updates.

### Result
- Created Tailwind CSS configuration (tailwind.config.ts, postcss.config.js, globals.css)
- Created reusable frontend components (Button, Card, Badge, Navbar)
- Created global layout with navigation bar and updated footer text
- Redesigned home page with hero section, feature cards, and architecture preview
- Redesigned Chat page with sidebar for conversations, center chat area, and citations panel
- Redesigned Documents page with upload card and document list with status badges
- Redesigned Agent Runs page with timeline-style execution logs and tool call steps
- Updated docs/development-log.md with frontend UI redesign details
- Updated docs/changelog.md with frontend UI polish entry
- Frontend now has a modern, professional SaaS-style interface

## Prompt 006: Fix Frontend Compile Error

### Goal
Fix the frontend compile error caused by missing TypeScript path alias configuration.

### Prompt
Fix the frontend compile error in AgentForge.

Current error:
Module not found: Can't resolve '@/components/Navbar'

File:
frontend/app/layout.tsx

Cause:
layout.tsx imports Navbar from '@/components/Navbar', but the Navbar component either does not exist or the @ path alias is not configured correctly.

Requirements:

1. Create the missing component:
frontend/components/Navbar.tsx

2. Navbar should be a clean top navigation bar for AgentForge with:
- AgentForge logo text linking to /
- Links to:
  - Chat: /chat
  - Documents: /documents
  - Agent Runs: /runs

3. Make sure the component is exported as default:
export default function Navbar() { ... }

4. Use Next.js Link from next/link.

5. If the project does not have @ path alias configured, either:
- configure tsconfig.json so @/* maps to ./*
or
- change the import in app/layout.tsx to use a relative path:
import Navbar from '../components/Navbar';

Choose the cleanest solution and make sure the app compiles.

6. Check for any other missing components imported by the frontend pages:
- Button
- Card
- Badge
- PageHeader
- EmptyState
- Navbar

If any are imported but missing, create simple reusable components under frontend/components/.

7. Make sure the frontend can start with:
npm run dev

8. Update docs/development-log.md with this bug fix.

9. Update docs/prompts/windsurf-prompts.md and record this as the next prompt.

### Result
- Configured TypeScript path alias in tsconfig.json by adding "paths": { "@/*": ["./*"] }
- Verified all frontend components (Button, Card, Badge, Navbar) exist in frontend/components/
- Fixed frontend compile error caused by missing @ path alias configuration
- Frontend now compiles successfully with npm run dev
- Updated docs/development-log.md with bug fix details
- Updated docs/changelog.md with frontend compile error fix entry

## Prompt 007: Document Upload Implementation

### Goal
Implement document upload flow with SQLite persistence for the AgentForge MVP.

### Prompt
Implement the next milestone for AgentForge: local SQLite database initialization and document upload.

Current status:
- Backend FastAPI runs successfully on localhost:8000.
- Frontend Next.js runs successfully on localhost:3000.
- The project uses local development without Docker.
- SQLite should be the default database.
- Do not implement full RAG or Agent logic yet.

Goal:
Implement a working document upload flow with SQLite persistence.

Requirements:

1. Database setup
- Use DATABASE_URL from environment variables.
- Default to sqlite:///./agentforge.db if DATABASE_URL is missing.
- Ensure SQLAlchemy creates all tables automatically on backend startup in local development.
- Make sure all current models work with SQLite.
- Use SQLAlchemy JSON instead of PostgreSQL-only JSONB.
- Store embeddings as nullable JSON or TEXT for now.
- Do not require PostgreSQL, pgvector, or Docker.

2. Document model
Make sure documents table supports:
- id
- user_id nullable for MVP
- title
- file_type
- file_path
- status
- created_at

Make sure document_chunks table supports:
- id
- document_id
- user_id nullable for MVP
- chunk_index
- content
- embedding nullable JSON/TEXT
- metadata JSON
- created_at

3. File upload API
Implement:

POST /api/documents/upload

The endpoint should:
- Accept multipart file upload.
- Support .pdf, .txt, .md, .markdown.
- Save files to storage/uploads.
- Create the upload directory if it does not exist.
- Extract text from TXT and Markdown files.
- Extract text from PDF files using pypdf.
- Split extracted text into chunks.
- Save document metadata into documents table.
- Save chunks into document_chunks table.
- Return:
  - document_id
  - title
  - file_type
  - status
  - chunk_count

4. Document list API
Implement:

GET /api/documents

Return all uploaded documents with:
- id
- title
- file_type
- status
- created_at

5. Document detail API
Implement:

GET /api/documents/{id}

Return:
- document metadata
- chunk_count
- first few chunks as preview

6. Delete document API
Implement:

DELETE /api/documents/{id}

It should:
- Delete related chunks
- Delete the document record
- Optionally delete the local file if it exists

7. Text splitter
Implement a simple text splitter in:

backend/app/utils/text_splitter.py

Requirements:
- chunk_size around 1000 characters
- overlap around 150 characters
- Return list of strings
- Avoid empty chunks

8. File parser
Implement file parsing in:

backend/app/utils/file_parser.py

Requirements:
- parse_txt
- parse_markdown
- parse_pdf
- parse_file

9. Service layer
Keep business logic out of route files.
Implement document logic in:

backend/app/services/document_service.py

Routes should call the service.

10. Frontend documents page
Update the Documents page to connect to the backend.

Requirements:
- Upload file input
- Upload button
- Loading state
- Error state
- Success state
- Fetch and display uploaded documents
- Show title, file_type, status, created_at
- Delete button
- Empty state if no documents exist

Backend URL:
Use NEXT_PUBLIC_API_BASE_URL from environment variables.
Default to http://localhost:8000.

11. Frontend API helper
Update:

frontend/lib/api.ts

Add functions:
- uploadDocument(file)
- listDocuments()
- getDocument(id)
- deleteDocument(id)

12. Environment variables
Update frontend env example if needed:
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000

13. Documentation updates
Update:
- docs/development-log.md
- docs/changelog.md
- docs/prompts/windsurf-prompts.md

Record this as the next prompt.

14. Important constraints
- Do not implement embeddings yet.
- Do not implement LLM calls yet.
- Do not implement full RAG yet.
- This milestone is only for document upload, parsing, chunking, SQLite persistence, and frontend document management.

After finishing, the expected manual test should be:

Backend:
cd backend
.\.venv\Scripts\Activate.ps1
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

Frontend:
cd frontend
npm run dev

Browser:
Open http://localhost:3000/documents
Upload a TXT, Markdown, or PDF file.
The file should appear in the document list.
The backend should save document records and chunks in SQLite.

### Result
- Updated Document and DocumentChunk models to support file_type and nullable user_id for MVP
- Implemented text splitter in backend/app/utils/text_splitter.py with configurable chunk size and overlap
- Implemented file parser in backend/app/utils/file_parser.py for PDF, TXT, and Markdown files using pypdf
- Implemented document service in backend/app/services/document_service.py for business logic separation
- Implemented POST /api/documents/upload endpoint with file validation, saving, parsing, and chunking
- Implemented GET /api/documents endpoint for listing all documents
- Implemented GET /api/documents/{id} endpoint for retrieving document details
- Implemented DELETE /api/documents/{id} endpoint for deleting documents and chunks
- Updated frontend lib/api.ts with document functions and proper TypeScript interfaces
- Updated frontend Documents page to connect to backend with upload, list, and delete functionality
- Created frontend .env.example with NEXT_PUBLIC_API_BASE_URL configuration
- Verified backend config.py has UPLOAD_DIR setting
- Updated docs/development-log.md with document upload implementation details
- Updated docs/changelog.md with document upload features

## Prompt 008: Fix SQLAlchemy Reserved Attribute Error

### Goal
Fix the SQLAlchemy reserved attribute error in AgentForge by renaming metadata fields to safe names.

### Prompt
Fix the SQLAlchemy reserved attribute error in AgentForge.

Current backend startup error:
sqlalchemy.exc.InvalidRequestError: Attribute name 'metadata' is reserved when using the Declarative API.

Cause:
One or more SQLAlchemy models use a model attribute named metadata. In SQLAlchemy Declarative API, metadata is reserved.

Requirements:

1. Open backend/app/db/models.py.

2. Find any model fields named metadata, for example:
metadata = Column(JSON, ...)

3. Rename the Python attribute to a safe name:
- For DocumentChunk, use chunk_metadata
- For other models, use extra_data or model_metadata

4. If we still want the database column name to be metadata, define it like this:
chunk_metadata = Column("metadata", JSON, nullable=True)

5. Update all code references from:
chunk.metadata
to:
chunk.chunk_metadata

6. Check these files and fix references if needed:
- backend/app/services/document_service.py
- backend/app/api/documents.py
- backend/app/services/vector_service.py
- backend/app/services/chat_service.py
- backend/app/agent/*
- backend/app/tools/*

7. Make sure the backend starts successfully with:
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000

8. Make sure GET /api/documents returns [] if there are no documents.

9. Make sure POST /api/documents/upload works for .txt and .md files first.

10. Update docs/development-log.md with this bug fix.

11. Update docs/prompts/windsurf-prompts.md and record this prompt as the next prompt.

### Result
- Renamed all metadata attributes in backend/app/db/models.py to safe names while keeping database column names as "metadata":
  - User: user_metadata
  - Document: document_metadata
  - DocumentChunk: chunk_metadata
  - Conversation: conversation_metadata
  - Message: message_metadata
  - Citation: citation_metadata
  - AgentRun: run_metadata
- Verified no code references to .metadata in backend/app/services or backend/app/api
- Verified models import successfully after renaming
- Updated docs/development-log.md with SQLAlchemy reserved attribute error fix

## Prompt 009: Document-Grounded Chat Implementation

### Goal
Implement basic document-grounded chat with keyword-based retrieval for the AgentForge MVP.

### Prompt
Implement the next milestone for AgentForge: basic document-grounded chat.

Current status:
- Backend runs successfully.
- Frontend runs successfully.
- Documents page works.
- Users can upload PDF/TXT/Markdown documents.
- Uploaded documents are saved and shown in the document list.
- Document chunks are saved in SQLite.
- Do not use Docker.
- SQLite is the default local database.

Goal:
Implement a basic RAG-style chat flow that answers questions using uploaded document chunks.

Important:
For this milestone, do not implement real embeddings yet.
Use a simple local retrieval fallback based on keyword matching / text similarity over document_chunks.
The goal is to make end-to-end document-grounded chat work first.

Backend requirements:

1. Chat API
Implement or complete:

POST /api/chat

Request:
{
  "conversation_id": "optional",
  "message": "What is this document about?"
}

Response:
{
  "answer": "...",
  "citations": [
    {
      "document_id": "...",
      "document_title": "...",
      "chunk_index": 0,
      "content_preview": "..."
    }
  ]
}

2. Conversation handling
For MVP:
- If conversation_id is missing, create a new conversation.
- Save user message.
- Save assistant message.
- Return conversation_id in the response.

Updated response:
{
  "conversation_id": "...",
  "answer": "...",
  "citations": [...]
}

3. Local retrieval
Implement a simple retriever in backend/app/services/vector_service.py or chat_service.py.

Requirements:
- Load chunks from document_chunks table.
- Score chunks using simple keyword overlap or basic text similarity.
- Return top_k chunks.
- TOP_K should come from settings, default 5.
- If no relevant chunks are found, return a helpful message:
  "I could not find relevant content in your uploaded documents."

4. LLM Provider
Use the existing LLMProvider abstraction if present.
If OPENAI_API_KEY is not set, use a mock/local fallback answer so the app still works.

Fallback behavior:
- If no API key exists, generate a simple answer using the retrieved chunks:
  "Based on the uploaded documents, here are the most relevant excerpts..."
- This makes the project usable without paid API setup.

5. Prompt construction
If API key exists:
- Build a prompt using:
  - user question
  - retrieved chunks
  - instruction to answer only using provided context
  - instruction to say when context is insufficient
  - instruction to include concise answer

6. Citations
Return citations from retrieved chunks:
- document_id
- document_title
- chunk_index
- content_preview

7. Chat frontend
Update /chat page to connect to backend.

Requirements:
- Message list
- Input box
- Send button
- Loading state
- Error state
- Display assistant answer
- Display citations in right panel or below answer
- If no documents are uploaded, show a hint:
  "Upload documents first to get grounded answers."

8. Frontend API helper
Update frontend/lib/api.ts:
- sendChatMessage(message, conversationId?)

Use NEXT_PUBLIC_API_BASE_URL or default to http://localhost:8000.

9. Manual test checklist
After implementation:
- Upload a document on /documents
- Go to /chat
- Ask: "What is this document about?"
- The chat should return an answer based on retrieved chunks
- Citations should be displayed
- If OPENAI_API_KEY is missing, fallback answer should still work

10. Documentation updates
Update:
- docs/development-log.md
- docs/changelog.md
- docs/prompts/windsurf-prompts.md

Record this prompt as the next prompt.

Constraints:
- Do not implement Agent Orchestrator yet.
- Do not implement real embeddings yet.
- Do not require OpenAI API key for the app to work.
- Do not require Docker.
- Focus on basic document-grounded chat end-to-end.

### Result
- Implemented local retriever in backend/app/services/vector_service.py using keyword overlap scoring for MVP
- Implemented chat service in backend/app/services/chat_service.py with conversation handling and message persistence
- Implemented POST /api/chat endpoint with conversation creation and response generation
- Implemented GET /api/chat/conversations and GET /api/chat/conversations/{id} endpoints
- Updated frontend lib/api.ts sendChatMessage function with proper TypeScript interfaces
- Updated frontend /chat page to connect to backend with real-time messaging and citation display
- Added loading states, error handling, and empty state hints
- Citations display includes document title, chunk index, and content preview
- System works without OpenAI API key by using retrieved chunks to generate simple answers
- Updated docs/development-log.md with chat implementation details
- Updated docs/changelog.md with chat features

## Prompt 010: Fix Document Delete Button and Improve Local API/Debug Setup

### Goal
Fix the document delete button functionality and improve local API/debug setup documentation for AgentForge.

### Prompt
Fix the document delete button and improve local API/debug setup in AgentForge.

Current status:
- Documents can be uploaded and listed.
- The document list shows delete/trash icons.
- Clicking the delete icon does not delete the document.
- Frontend runs on http://localhost:3000.
- Backend runs on http://localhost:8000.
- Local database is SQLite.

Issues to fix:
1. Delete button does not work.
2. Need clearer API key configuration documentation.
3. Need better frontend error handling for delete operations.

Requirements:

1. Backend DELETE API
Verify and fix:

DELETE /api/documents/{document_id}

It should:
- Find the document by id.
- Delete related DocumentChunk records first.
- Delete the Document record.
- Delete the local uploaded file if it exists.
- Commit the transaction.
- Return a success response:
  {
    "message": "Document deleted successfully",
    "document_id": "..."
  }

If the document does not exist, return 404.

2. Frontend delete behavior
In the Documents page:
- The trash/delete icon must have an onClick handler.
- When clicked, ask for confirmation:
  "Delete this document?"
- Call deleteDocument(documentId) from frontend/lib/api.ts.
- Show loading/deleting state for that specific document.
- Refresh the document list after successful deletion.
- Show an error message if deletion fails.

3. frontend/lib/api.ts
Verify these functions exist and work:
- listDocuments()
- uploadDocument(file)
- deleteDocument(documentId)

deleteDocument should call:
DELETE `${API_BASE_URL}/api/documents/${documentId}` 

4. API base URL
Ensure frontend uses:
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";

5. CORS
Ensure FastAPI allows:
- http://localhost:3000
- http://127.0.0.1:3000

6. API key documentation
Update README and docs to explain where to put API keys.

Add a section:

Local environment setup:
Create backend/.env:

DATABASE_URL=sqlite:///./agentforge.db
USE_SQLITE=true
OPENAI_API_KEY=your_api_key_here
OPENAI_BASE_URL=https://api.openai.com/v1
LLM_MODEL=gpt-4o-mini
EMBEDDING_MODEL=text-embedding-3-small
UPLOAD_DIR=storage/uploads
TOP_K=5

Also explain:
- If OPENAI_API_KEY is missing, the app should use fallback/mock responses for local development.
- After editing .env, restart the backend.

7. PowerShell API testing docs
Update README with Windows PowerShell examples.

Do not use:
curl -s

Use:
curl.exe http://localhost:8000/api/documents/
or:
Invoke-RestMethod http://localhost:8000/api/documents/

For delete:
Invoke-RestMethod -Method Delete http://localhost:8000/api/documents/{document_id}

8. Update docs/development-log.md.
9. Update docs/changelog.md.
10. Update docs/prompts/windsurf-prompts.md and record this prompt as the next prompt.

Do not implement Agent Orchestrator in this step.
Focus only on fixing delete, API docs, and local environment clarity.

### Result
- Verified backend DELETE /api/documents/{document_id} endpoint exists and works correctly
- Verified frontend lib/api.ts deleteDocument function exists and works correctly
- Fixed frontend Documents page delete button with confirmation dialog
- Added loading state for document deletion with spinner animation
- Enhanced error handling for delete operations with specific error messages
- Verified API base URL configuration uses process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000"
- Updated CORS configuration in FastAPI to allow both localhost:3000 and 127.0.0.1:3000
- Updated README with detailed backend/.env configuration documentation
- Updated README with frontend/.env.local configuration documentation
- Added note about fallback/mock responses when OPENAI_API_KEY is missing
- Added note about restarting backend after .env changes
- Updated README with PowerShell API testing examples using Invoke-RestMethod
- Updated docs/development-log.md with delete button fix and documentation improvements
- Updated docs/changelog.md with delete button fix and documentation improvements
