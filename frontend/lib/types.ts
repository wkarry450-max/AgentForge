/**
 * TypeScript type definitions for AgentForge.
 */

export interface Message {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  created_at: string;
  metadata?: Record<string, any>;
}

export interface Conversation {
  id: string;
  title?: string;
  user_id: string;
  created_at: string;
  updated_at: string;
  messages: Message[];
  metadata?: Record<string, any>;
}

export interface Document {
  id: string;
  title: string;
  filename: string;
  file_path: string;
  file_size?: number;
  mime_type?: string;
  status: "pending" | "processing" | "completed" | "failed";
  owner_id: string;
  created_at: string;
  updated_at: string;
  metadata?: Record<string, any>;
}

export interface DocumentChunk {
  id: string;
  document_id: string;
  content: string;
  chunk_index: number;
  embedding?: number[];
  metadata?: Record<string, any>;
}

export interface AgentRun {
  id: string;
  task: string;
  status: "pending" | "running" | "completed" | "failed";
  result?: Record<string, any>;
  error_message?: string;
  user_id: string;
  created_at: string;
  updated_at: string;
  steps: AgentStep[];
  tool_calls: ToolCall[];
  metadata?: Record<string, any>;
}

export interface AgentStep {
  id: string;
  agent_run_id: string;
  step_type: "planning" | "reasoning" | "execution" | "reflection";
  description?: string;
  input_data?: Record<string, any>;
  output_data?: Record<string, any>;
  step_order: number;
}

export interface ToolCall {
  id: string;
  agent_run_id: string;
  tool_name: string;
  tool_input: Record<string, any>;
  tool_output?: Record<string, any>;
  status: "pending" | "running" | "completed" | "failed";
  error_message?: string;
  execution_time_ms?: number;
}

export interface Citation {
  id: string;
  message_id: string;
  text: string;
  chunk_id?: string;
  metadata?: Record<string, any>;
}
