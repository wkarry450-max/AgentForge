"""
Pydantic schemas for agent-related data structures.
"""
from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any
from uuid import UUID
from datetime import datetime


class AgentStep(BaseModel):
    step_type: str = Field(..., description="Type of step: planning, reasoning, execution, reflection")
    description: Optional[str] = Field(None, description="Description of the step")
    input_data: Optional[Dict[str, Any]] = Field(None, description="Input data for the step")
    output_data: Optional[Dict[str, Any]] = Field(None, description="Output data from the step")
    step_order: int = Field(..., description="Order of the step in the execution plan")


class ToolCall(BaseModel):
    tool_name: str = Field(..., description="Name of the tool being called")
    tool_input: Dict[str, Any] = Field(..., description="Input parameters for the tool")
    tool_output: Optional[Dict[str, Any]] = Field(None, description="Output from the tool")
    status: str = Field(default="pending", description="Status: pending, running, completed, failed")
    error_message: Optional[str] = Field(None, description="Error message if the tool call failed")
    execution_time_ms: Optional[int] = Field(None, description="Execution time in milliseconds")


class AgentRun(BaseModel):
    id: UUID = Field(..., description="Unique identifier for the agent run")
    task: str = Field(..., description="The task being executed")
    status: str = Field(default="pending", description="Status: pending, running, completed, failed")
    result: Optional[Dict[str, Any]] = Field(None, description="Final result of the agent run")
    error_message: Optional[str] = Field(None, description="Error message if the run failed")
    created_at: datetime = Field(..., description="Timestamp when the run was created")
    updated_at: Optional[datetime] = Field(None, description="Timestamp when the run was last updated")
    steps: List[AgentStep] = Field(default_factory=list, description="Steps executed during the run")
    tool_calls: List[ToolCall] = Field(default_factory=list, description="Tool calls made during the run")
