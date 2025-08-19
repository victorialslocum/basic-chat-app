// Chat related types
export interface Message {
  id: string;
  content: string;
  sender: 'user' | 'assistant';
  timestamp: string;
  chatId?: string;
  sources?: SearchResult[];
  isLoading?: boolean;
}

export interface Chat {
  id: string;
  title: string;
  messages: Message[];
  createdAt: string;
  updatedAt: string;
  length: number;
}

// Search related types
export interface SearchQuery {
  query: string;
}

export interface SearchResult {
  id: string;
  doc_id: string;
  contract_type: string;
  contract_text: string;
  author: string;
  date: string;
  contract_length: number;
}

// Upload related types
export interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  url: string;
  uploadedAt: string;
  status: 'uploading' | 'processing' | 'completed' | 'error';
  error?: string;
}

export interface UploadProgress {
  fileId: string;
  progress: number;
  status: 'uploading' | 'processing' | 'completed' | 'error';
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface ChatResponse {
  message: Message;
  chatId: string;
  sources?: SearchResult[];
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

// Component props types
export interface ChatMessageProps {
  message: Message;
  isLast?: boolean;
}

export interface ChatInputProps {
  onSendMessage: (content: string) => void;
  disabled?: boolean;
  placeholder?: string;
}

export interface SearchBarProps {
  onSearch: (query: SearchQuery) => void;
  placeholder?: string;
}

export interface FileUploadProps {
  onFileUpload: (files: File[]) => void;
  acceptedTypes?: string[];
  maxSize?: number;
  multiple?: boolean;
}
