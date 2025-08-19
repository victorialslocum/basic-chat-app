from pydantic import BaseModel, Field
from typing import List, Optional, Union
from datetime import datetime
from enum import Enum

# Enums
class SenderType(str, Enum):
    USER = "user"
    ASSISTANT = "assistant"

class FileStatus(str, Enum):
    UPLOADING = "uploading"
    PROCESSING = "processing"
    COMPLETED = "completed"
    ERROR = "error"

# Base Models
class SearchQuery(BaseModel):
    query: str

class SearchResult(BaseModel):
    id: str
    doc_id: int
    contract_type: str
    contract_text: str
    date: datetime
    author: str
    contract_length: int

class Message(BaseModel):
    id: str
    content: str
    sender: SenderType
    timestamp: datetime
    chatId: Optional[str] = None
    sources: Optional[List[SearchResult]] = None

class Chat(BaseModel):
    id: str
    title: str
    messages: List[Message] = []
    createdAt: datetime
    updatedAt: datetime
    length: int

class UploadedFile(BaseModel):
    id: str
    name: str
    size: int
    type: str
    url: str
    uploadedAt: datetime
    status: FileStatus
    error: Optional[str] = None

# Request/Response Models
class SendMessageRequest(BaseModel):
    content: str
    chatId: Optional[str] = None

class SearchRequest(BaseModel):
    query: str

class ApiResponse(BaseModel):
    success: bool
    data: Optional[Union[dict, list, SearchResult]] = None
    error: Optional[str] = None
    message: Optional[str] = None
    sources: Optional[List[SearchResult]] = None

# Weaviate Collection Schemas
class ChatCollection(BaseModel):
    id: str
    title: str
    messageCount: int
    createdAt: datetime
    updatedAt: datetime

class MessageCollection(BaseModel):
    id: str
    chatId: str
    content: str
    sender: str
    timestamp: datetime
    sources: Optional[List[SearchResult]] = None

class FinancialContractCollection(BaseModel):
    id: str
    doc_id: int
    contract_type: str
    contract_text: str
    author: str
    date: datetime
    contract_length: int
