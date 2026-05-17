from pydantic_settings import BaseSettings
from typing import Optional


class Settings(BaseSettings):
    # Database
    DATABASE_URL: str = "sqlite:///./agentforge.db"
    USE_SQLITE: bool = True
    
    # OpenAI
    OPENAI_API_KEY: Optional[str] = None
    OPENAI_BASE_URL: Optional[str] = None
    LLM_MODEL: str = "gpt-4"
    EMBEDDING_MODEL: str = "text-embedding-3-small"
    
    # Storage
    UPLOAD_DIR: str = "storage/uploads"
    
    # RAG
    TOP_K: int = 5
    
    class Config:
        env_file = ".env"
        case_sensitive = True


settings = Settings()
