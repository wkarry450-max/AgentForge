/**
 * API client for communicating with the AgentForge backend.
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000";

export interface ChatRequest {
  message: string;
  conversation_id?: string;
}

export interface ChatResponse {
  response: string;
  conversation_id: string;
  citations: Array<{
    text: string;
    document_id: string;
    chunk_id: string;
  }>;
}

export interface DocumentUploadResponse {
  document_id: string;
  title: string;
  file_type: string;
  status: string;
  chunk_count: number;
}

export interface Document {
  id: string;
  title: string;
  filename: string;
  file_type: string;
  file_size?: number;
  status: string;
  created_at: string;
}

export interface DocumentDetail extends Document {
  file_path: string;
  mime_type?: string;
  chunk_count: number;
}

export interface AgentRunRequest {
  task: string;
  context?: Record<string, any>;
}

export interface AgentRunResponse {
  run_id: string;
  status: string;
  result?: Record<string, any>;
}

export async function sendMessage(request: ChatRequest): Promise<ChatResponse> {
  const response = await fetch(`${API_BASE_URL}/api/chat/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || "Failed to send message");
  }
  
  return response.json();
}

export async function uploadDocument(file: File): Promise<DocumentUploadResponse> {
  const formData = new FormData();
  formData.append("file", file);
  
  const response = await fetch(`${API_BASE_URL}/api/documents/upload`, {
    method: "POST",
    body: formData,
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || "Failed to upload document");
  }
  
  return response.json();
}

export async function listDocuments(): Promise<Document[]> {
  const response = await fetch(`${API_BASE_URL}/api/documents/`);
  
  if (!response.ok) {
    throw new Error("Failed to list documents");
  }
  
  const data = await response.json();
  return data.documents;
}

export async function getDocument(documentId: string): Promise<DocumentDetail> {
  const response = await fetch(`${API_BASE_URL}/api/documents/${documentId}`);
  
  if (!response.ok) {
    throw new Error("Failed to get document");
  }
  
  return response.json();
}

export async function deleteDocument(documentId: string): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/api/documents/${documentId}`, {
    method: "DELETE",
  });
  
  if (!response.ok) {
    throw new Error("Failed to delete document");
  }
}

export async function createAgentRun(request: AgentRunRequest): Promise<AgentRunResponse> {
  const response = await fetch(`${API_BASE_URL}/api/agent/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });
  
  if (!response.ok) {
    throw new Error("Failed to create agent run");
  }
  
  return response.json();
}

export async function listAgentRuns(): Promise<any[]> {
  const response = await fetch(`${API_BASE_URL}/api/agent/`);
  
  if (!response.ok) {
    throw new Error("Failed to list agent runs");
  }
  
  const data = await response.json();
  return data.runs;
}

export async function getAgentRun(runId: string): Promise<any> {
  const response = await fetch(`${API_BASE_URL}/api/agent/${runId}`);
  
  if (!response.ok) {
    throw new Error("Failed to get agent run");
  }
  
  return response.json();
}
