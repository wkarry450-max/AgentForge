"""
Base tool class for agent tools.
"""
from abc import ABC, abstractmethod
from typing import Dict, Any


class BaseTool(ABC):
    """
    Abstract base class for all agent tools.
    """
    
    name: str = "base_tool"
    description: str = "Base tool description"
    
    @abstractmethod
    async def execute(self, input_data: Dict[str, Any]) -> Dict[str, Any]:
        """
        Execute the tool with the given input data.
        """
        pass
    
    def get_schema(self) -> Dict[str, Any]:
        """
        Return the schema for this tool's input.
        """
        return {
            "name": self.name,
            "description": self.description,
            "input_schema": {}
        }
