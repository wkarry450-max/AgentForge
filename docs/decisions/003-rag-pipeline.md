# ADR 003: RAG Pipeline

## Status
Accepted

## Context
AgentForge needs a Retrieval-Augmented Generation (RAG) system to enable intelligent document-based question answering. The system should ingest documents, generate embeddings, perform vector similarity search, and generate responses with citations.

## Decision
We have selected a standard RAG pipeline with the following components:

### Pipeline Components
1. **Document Parser**: Extracts text from various file formats (PDF, DOCX, TXT)
2. **Text Splitter**: Chunks documents into optimal sizes for embedding
3. **Embedding Provider**: Generates vector embeddings using OpenAI
4. **Vector Store**: Stores and retrieves embeddings using PostgreSQL with pgvector
5. **Retriever**: Performs similarity search to find relevant chunks
6. **Response Generator**: Generates responses using retrieved context
7. **Citation Generator**: Creates citations linking responses to source documents

## Rationale

### Document Parser
- **Multi-format support**: Handles PDF, DOCX, and TXT files
- **Metadata extraction**: Extracts document metadata for enhanced retrieval
- **Error handling**: Gracefully handles parsing failures
- **Extensibility**: Easy to add support for additional formats

### Text Splitter
- **Optimal chunking**: Chunks are sized for optimal embedding and retrieval
- **Overlap preservation**: Maintains context between chunks with overlap
- **Multiple strategies**: Supports character-based, paragraph-based, and semantic splitting
- **Metadata enrichment**: Tags chunks with source information for citation

### Embedding Provider
- **High quality**: OpenAI embeddings are state-of-the-art
- **Standard dimensions**: 1536-dimensional vectors are well-supported
- **Provider abstraction**: Easy to switch to other providers (Cohere, HuggingFace)
- **Batch processing**: Efficient batch embedding for cost optimization

### Vector Store (PostgreSQL with pgvector)
- **Integrated database**: No separate vector database needed
- **ACID compliance**: Transactional integrity for embeddings
- **SQL integration**: Can combine vector search with SQL filters
- **Cost-effective**: No additional infrastructure costs
- **Mature**: Well-tested extension with active development

### Retriever
- **Similarity search**: Finds most relevant chunks using cosine similarity
- **Top-K retrieval**: Returns top K results (configurable)
- **Filtering**: Supports filtering by document, metadata, etc.
- **Hybrid search**: Can combine vector search with keyword search (future)

### Response Generator
- **Context-aware**: Uses retrieved chunks as context for generation
- **Citation integration**: Generates responses with inline citations
- **Conversation history**: Maintains context across multi-turn conversations
- **Quality control**: Validates responses for relevance and accuracy

### Citation Generator
- **Source linking**: Links responses to specific document chunks
- **Transparency**: Users can verify information sources
- **Trustworthiness**: Citations increase trust in AI responses
- **Debugging**: Helps identify retrieval issues

## Pipeline Flow

1. **Document Upload**: User uploads a document
2. **Parsing**: Document parser extracts text
3. **Chunking**: Text splitter divides text into chunks
4. **Embedding**: Embedding provider generates vectors
5. **Storage**: Vector store saves embeddings with metadata
6. **Query**: User asks a question
7. **Query Embedding**: Query is converted to vector
8. **Retrieval**: Retriever finds similar chunks
9. **Context Assembly**: Retrieved chunks are assembled into context
10. **Generation**: LLM generates response with context
11. **Citation**: Citation generator creates source links
12. **Response**: Response with citations is returned to user

## Chunking Strategy

We use a hybrid chunking approach:

- **Primary**: Character-based chunking with overlap (1000 chars, 200 overlap)
- **Fallback**: Paragraph-based chunking for better semantic boundaries
- **Metadata**: Each chunk includes source document ID and position
- **Future**: Semantic chunking using sentence embeddings for better boundaries

## Embedding Strategy

- **Model**: OpenAI text-embedding-3-small (cost-effective, high quality)
- **Dimensions**: 1536 (standard for OpenAI embeddings)
- **Batching**: Process chunks in batches to optimize API calls
- **Caching**: Cache embeddings to avoid re-computation
- **Future**: Experiment with larger models or custom embeddings

## Retrieval Strategy

- **Algorithm**: Cosine similarity search
- **Top-K**: Default to 5 chunks, configurable per query
- **Threshold**: Minimum similarity score (to be implemented)
- **Reranking**: Optional reranking of results (future)
- **Hybrid**: Combine vector search with keyword search (future)

## Alternatives Considered

### Vector Database (Pinecone, Weaviate, Chroma)
- **Pros**: Specialized for vector search, often faster
- **Cons**: Additional infrastructure, additional cost, complexity
- **Rejected**: pgvector is sufficient for our use case and reduces complexity

### No Chunking (Full Document Embedding)
- **Pros**: Simpler, preserves full context
- **Cons**: Poor retrieval granularity, large embeddings
- **Rejected**: Chunking provides better retrieval precision

### Fixed-Size Chunking Only
- **Pros**: Simple, predictable
- **Cons**: May break semantic boundaries
- **Rejected**: Hybrid approach provides better semantic coherence

### No Citations
- **Pros**: Simpler implementation
- **Cons**: Lack of transparency, trust issues
- **Rejected**: Citations are essential for trustworthiness

## Consequences

### Positive
- Proven RAG architecture with good performance
- Integrated vector storage reduces complexity
- Citations increase trust and transparency
- Extensible design allows future enhancements
- PostgreSQL integration simplifies operations
- Provider abstraction allows switching models

### Negative
- OpenAI API dependency for embeddings
- Embedding costs at scale
- Chunking requires tuning for optimal results
- Vector search performance needs optimization at scale
- Complex pipeline with multiple components

## Implementation Notes

- All components use async/await for non-blocking operations
- Embeddings are stored as pgvector vectors in DocumentChunk table
- Citations are linked to both messages and chunks
- Document status tracks processing state (pending, processing, completed, failed)
- Error handling at each stage with retry logic

## Future Enhancements

- Semantic chunking using sentence embeddings
- Hybrid search (vector + keyword)
- Reranking using cross-encoders
- Multi-document retrieval
- Query expansion and reformulation
- Hierarchical retrieval (document → section → chunk)
- Caching of retrieval results
- Personalized retrieval based on user history

## Performance Considerations

- Batch embedding to reduce API calls
- Index embeddings for faster similarity search
- Cache frequent queries
- Implement rate limiting for API calls
- Monitor embedding costs and optimize

## References
- [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/abs/2005.11401)
- [LangChain RAG Tutorial](https://python.langchain.com/docs/use_cases/question_answering/)
- [pgvector Documentation](https://github.com/pgvector/pgvector)
