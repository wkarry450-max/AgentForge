"""
Prompt templates for agent interactions.
Placeholder implementation - to be replaced with actual prompts.
"""


SYSTEM_PROMPT = """
You are AgentForge, an AI agent workspace designed to help with document analysis, 
research, and task execution using retrieval-augmented generation (RAG).
"""


PLANNING_PROMPT = """
Break down the following task into executable steps:

Task: {task}

Context: {context}

Provide a step-by-step plan.
"""


REASONING_PROMPT = """
Analyze the current situation and determine the next action:

Task: {task}
Current Step: {step}
Context: {context}
Previous Results: {previous_results}

Provide your reasoning and next action.
"""


TOOL_SELECTION_PROMPT = """
Select the appropriate tool to complete the current step:

Step: {step}
Available Tools: {tools}
Context: {context}

Select the best tool and provide the input parameters.
"""
