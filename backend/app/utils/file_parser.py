"""
File parser for extracting text from different file formats.
"""

from typing import Optional
from pathlib import Path


def parse_txt(file_path: str) -> str:
    """
    Parse text from a TXT file.
    
    Args:
        file_path: Path to the TXT file
        
    Returns:
        Extracted text content
    """
    with open(file_path, 'r', encoding='utf-8') as f:
        return f.read()


def parse_markdown(file_path: str) -> str:
    """
    Parse text from a Markdown file.
    
    Args:
        file_path: Path to the Markdown file
        
    Returns:
        Extracted text content
    """
    with open(file_path, 'r', encoding='utf-8') as f:
        return f.read()


def parse_pdf(file_path: str) -> str:
    """
    Parse text from a PDF file using pypdf.
    
    Args:
        file_path: Path to the PDF file
        
    Returns:
        Extracted text content
    """
    try:
        from pypdf import PdfReader
        
        reader = PdfReader(file_path)
        text = ""
        for page in reader.pages:
            text += page.extract_text() + "\n"
        return text.strip()
    except Exception as e:
        raise ValueError(f"Failed to parse PDF: {str(e)}")


def parse_file(file_path: str, file_type: Optional[str] = None) -> str:
    """
    Parse text from a file based on its type.
    
    Args:
        file_path: Path to the file
        file_type: Type of file (txt, md, markdown, pdf). If None, inferred from extension.
        
    Returns:
        Extracted text content
        
    Raises:
        ValueError: If file type is not supported
    """
    path = Path(file_path)
    
    if file_type is None:
        file_type = path.suffix.lower().lstrip('.')
    
    # Normalize file type
    if file_type == 'md':
        file_type = 'markdown'
    
    parsers = {
        'txt': parse_txt,
        'markdown': parse_markdown,
        'md': parse_markdown,
        'pdf': parse_pdf,
    }
    
    if file_type not in parsers:
        raise ValueError(f"Unsupported file type: {file_type}")
    
    return parsers[file_type](file_path)
