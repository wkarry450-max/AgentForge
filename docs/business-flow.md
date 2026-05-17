# AgentForge Business Flows

## Overview

This document describes the key business flows in AgentForge, from document upload to agent task execution.

## Document Upload Flow

1. **User Uploads Document**
   - User selects file (PDF, DOCX, or TXT) via DocumentUploader component
   - Frontend validates file type and size
   - File is sent to `/api/documents/upload` endpoint

2. **Document Storage**
   - Backend receives file via DocumentService
   - File is saved to `storage/uploads/` directory
   - Document record is created in database with status "pending"

3. **Document Parsing**
   - FileParser extracts text based on MIME type
   - PDF: Uses pypdf library
   - DOCX: Uses python-docx library
   - TXT: Direct file reading

4. **Text Chunking**
   - TextSplitter divides document into chunks
   - Default chunk size: 1000 characters
   - Default chunk overlap: 200 characters
   - Chunks are stored in database with DocumentChunk records

5. **Embedding Generation**
   - Each chunk is sent to EmbeddingProvider
   - OpenAI text-embedding-3-small model generates embeddings
   - Embeddings are stored in DocumentChunk.embedding field (TEXT for SQLite, vector for PostgreSQL+pgvector)

6. **Status Update**
   - Document status is updated to "completed"
   - Document is now available for RAG queries

## Document Parsing and Chunking Flow

1. **File Type Detection**
   - MIME type is determined from file extension or content
   - Appropriate parser is selected

2. **Text Extraction**
   - Parser reads file and extracts plain text
   - Metadata (author, creation date, etc.) is extracted if available

3. **Chunking Strategy**
   - Text is split by paragraphs first
   - Long paragraphs are further split by character count
   - Overlap is maintained between chunks for context preservation
   - Chunk index is assigned for ordering

4. **Metadata Enrichment**
   - Each chunk is tagged with source document ID
   - Chunk position and context metadata is stored
   - Custom metadata can be added for advanced retrieval

## Embedding and Vector Storage Flow

1. **Embedding Request**
   - DocumentService sends chunks to EmbeddingProvider
   - Batch processing is used for efficiency
   - Rate limiting is applied to respect API limits

2. **Embedding Generation**
   - OpenAI API processes text chunks
   - 1536-dimensional vectors are returned
   - Processing time is logged for monitoring

3. **Vector Storage**
   - VectorService stores embeddings in database (SQLite for local, PostgreSQL with pgvector for production)
   - Vector operations are handled appropriately for the database type
   - Indexes are created for efficient similarity search (pgvector indexes in production)

4. **Validation**
   - Embedding dimensions are validated
   - Storage success is confirmed
   - Failed embeddings are logged for retry

## RAG Chat Flow

1. **User Query**
   - User enters question via ChatBox component
   - Query is sent to `/api/chat/` endpoint with conversation_id

2. **Query Embedding**
   - ChatService generates embedding for user query
   - Same embedding model used as documents

3. **Vector Search**
   - VectorService performs similarity search
   - Top-K most similar chunks are retrieved (default: 5)
   - Filters can be applied (e.g., specific documents)

4. **Context Assembly**
   - Retrieved chunks are assembled into context
   - Citations are tracked for each chunk
   - Context is formatted for LLM prompt

5. **Response Generation**
   - LLM generates response using context
   - Response includes citations to source chunks
   - Conversation history is maintained for context

6. **Response Delivery**
   - Response is returned to frontend
   - Citations are displayed in CitationsPanel
   - Message is stored in conversation history

## Agent Task Execution Flow

1. **Task Submission**
   - User submits task via agent interface
   - Task is sent to `/api/agent/` endpoint
   - AgentRun record is created with status "pending"

2. **Intent Classification**
   - Orchestrator analyzes task to determine intent
   - Task type is identified (analysis, research, calculation, etc.)
   - Appropriate tools are selected

3. **Planning**
   - Planner breaks down task into steps
   - Each step has type, description, and expected output
   - Dependencies between steps are identified

4. **Execution**
   - Executor processes steps in order
   - For each step:
     - Reasoning: LLM determines approach
     - Tool Selection: Appropriate tool is chosen
     - Tool Execution: Tool is called with parameters
     - Result Processing: Output is validated and stored

5. **Reflection**
   - After each step, executor reflects on results
   - If step failed, alternative approach is tried
   - If step succeeded, next step is executed

6. **Logging**
   - AgentLogService records all steps
   - Tool calls are logged with inputs/outputs
   - Execution time and status are tracked

7. **Completion**
   - When all steps complete, result is assembled
   - AgentRun status is updated to "completed"
   - Result is returned to frontend
   - Execution timeline is displayed in AgentRunTimeline

## Tool Calling Flow

1. **Tool Selection**
   - Executor analyzes step requirements
   - Available tools are evaluated
   - Best tool is selected based on capability

2. **Parameter Preparation**
   - Tool input schema is retrieved
   - Required parameters are extracted from context
   - Parameters are validated against schema

3. **Tool Execution**
   - Tool is called with prepared parameters
   - Execution is monitored for timeout
   - Status is updated in real-time

4. **Result Processing**
   - Tool output is validated
   - Errors are caught and logged
   - Result is formatted for next step

5. **Logging**
   - ToolCall record is created
   - Input, output, and execution time are stored
   - Status is updated (completed/failed)

## Agent Run Logging Flow

1. **Run Initialization**
   - AgentLogService creates AgentRun record
   - User ID, task, and timestamp are stored
   - Status is set to "pending"

2. **Step Logging**
   - Each step is logged as AgentStep record
   - Step type, description, and order are stored
   - Input and output data are serialized as JSON (JSONB in PostgreSQL)

3. **Tool Call Logging**
   - Each tool call is logged as ToolCall record
   - Tool name, input, output are stored
   - Execution time and status are tracked

4. **Status Updates**
   - Status is updated throughout execution
   - Errors are logged with detailed messages
   - Final status is set on completion

5. **Query and Display**
   - Frontend queries agent runs via API
   - Timeline is reconstructed from logs
   - Detailed view shows steps and tool calls

## Citation Generation Flow

1. **Response Generation**
   - LLM generates response with context
   - Response includes references to source chunks

2. **Citation Extraction**
   - ChatService extracts citation references
   - Chunk IDs are identified from context

3. **Citation Record Creation**
   - Citation records are created in database
   - Linked to message and source chunks
   - Citation text and metadata are stored

4. **Display**
   - Frontend retrieves citations via API
   - Citations are displayed in CitationsPanel
   - Users can click to view source context

## Error Handling Flows

1. **Document Upload Errors**
   - Invalid file type: Return 400 error
   - File too large: Return 413 error
   - Parsing failure: Update document status to "failed"

2. **RAG Query Errors**
   - No documents found: Return friendly message
   - Embedding generation failure: Return error with retry suggestion
   - LLM timeout: Return partial response with timeout notice

3. **Agent Execution Errors**
   - Tool failure: Log error, try alternative approach
   - Planning failure: Return error with task clarification request
   - Timeout: Update status to "failed" with error message

4. **Database Errors**
   - Connection failure: Retry with exponential backoff
   - Query failure: Log error, return 500 response
   - Constraint violation: Return 400 error with details
