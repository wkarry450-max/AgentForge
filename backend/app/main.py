from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api import documents, chat, agent_runs
from app.db.session import engine, Base

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AgentForge API",
    description="RAG-powered AI Agent Workspace API",
    version="0.1.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(documents.router, prefix="/api/documents", tags=["documents"])
app.include_router(chat.router, prefix="/api/chat", tags=["chat"])
app.include_router(agent_runs.router, prefix="/api/agent", tags=["agent"])


@app.get("/")
async def root():
    return {"message": "AgentForge API", "version": "0.1.0"}


@app.get("/health")
async def health_check():
    return {"status": "healthy"}
