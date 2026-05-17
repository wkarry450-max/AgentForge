# ADR 001: Technology Stack

## Status
Accepted

## Context
AgentForge is a full-stack AI Agent system for portfolio and job applications. The system needs to support document upload, RAG-based question answering, AI Agent orchestration, tool calling, execution logs, and a clean web interface. We need to choose technologies that are modern, production-ready, and demonstrate strong engineering skills.

## Decision
We have selected the following technology stack:

### Frontend
- **Next.js 14**: React framework with server-side rendering, API routes, and excellent developer experience
- **React 18**: Industry-standard UI library with hooks and concurrent features
- **TypeScript**: Type safety for better code quality and developer experience
- **Tailwind CSS**: Utility-first CSS framework for rapid, consistent styling
- **shadcn/ui compatible structure**: Modern component library architecture

### Backend
- **Python 3.11**: Modern Python with performance improvements and type hints
- **FastAPI**: Modern, fast (Starlette-based), async web framework with automatic API documentation
- **SQLAlchemy**: Mature ORM with support for async operations and multiple databases
- **Pydantic**: Data validation using Python type annotations, integrates perfectly with FastAPI
- **PostgreSQL**: Robust, ACID-compliant relational database
- **pgvector**: PostgreSQL extension for vector similarity search, essential for RAG

### Infrastructure
- **Docker Compose**: Container orchestration for local development and deployment
- **Docker**: Containerization for consistency across environments
- **Local file storage**: Simple, reliable file storage for uploaded documents

## Rationale

### Next.js
- **Server-side rendering**: Better SEO and initial load performance
- **API routes**: Built-in backend for simple endpoints
- **App Router**: Modern file-based routing with layouts and streaming
- **Industry standard**: Widely used in production, strong community support
- **TypeScript support**: First-class TypeScript integration

### FastAPI
- **Performance**: Built on Starlette and Pydantic, one of the fastest Python frameworks
- **Async/await**: Native async support for I/O-bound operations
- **Automatic docs**: Swagger UI and ReDoc automatically generated
- **Type safety**: Pydantic validation ensures data integrity
- **Modern design**: Dependency injection, middleware, and background tasks

### PostgreSQL with pgvector
- **Vector search**: pgvector enables efficient similarity search for RAG
- **ACID compliance**: Reliable transactional integrity
- **Mature ecosystem**: Extensive tooling and community support
- **Scalability**: Handles large datasets and high concurrency
- **JSONB support**: Flexible schema for metadata storage

### Provider Abstractions
- **Flexibility**: Easy to switch between OpenAI, Anthropic, or other providers
- **Testing**: Mock implementations for unit tests
- **Cost optimization**: Switch to cheaper providers when appropriate
- **Future-proof**: New providers can be added without major refactoring

### SQLAlchemy
- **Mature**: Battle-tested ORM with extensive features
- **Async support**: AsyncSession for non-blocking database operations
- **Database agnostic**: Easy to switch databases if needed
- **Migration support**: Alembic integration for schema migrations

### Docker Compose
- **Reproducibility**: Consistent environment across machines
- **Simplicity**: Easy local development setup
- **Isolation**: Services run in isolated containers
- **Scalability**: Easy to extend to Kubernetes or cloud platforms

## Alternatives Considered

### Frontend Alternatives
- **Create React App**: Deprecated in favor of Vite/Next.js
- **Vite**: Fast, but Next.js offers more features (SSR, API routes)
- **Vue.js**: Less popular in enterprise settings

### Backend Alternatives
- **Django**: More opinionated, slower, less async support
- **Flask**: Too minimal, requires more boilerplate
- **Node.js/Express**: Python better for AI/ML ecosystem

### Database Alternatives
- **MongoDB**: No ACID, less mature vector search
- **Pinecone**: External dependency, additional cost
- **ChromaDB**: Less mature, smaller community

## Consequences

### Positive
- Modern, production-ready stack
- Strong type safety throughout
- Excellent developer experience
- Industry-standard technologies
- Easy to explain in interviews
- Good performance characteristics
- Extensive community support

### Negative
- Learning curve for developers unfamiliar with stack
- PostgreSQL with pgvector requires specific knowledge
- Docker adds complexity to local development
- More moving parts than a simple monolith

## References
- [Next.js Documentation](https://nextjs.org/docs)
- [FastAPI Documentation](https://fastapi.tiangolo.com)
- [pgvector GitHub](https://github.com/pgvector/pgvector)
- [SQLAlchemy Documentation](https://docs.sqlalchemy.org)
