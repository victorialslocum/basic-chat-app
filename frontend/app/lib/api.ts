import { 
  Message, 
  Chat, 
  SearchQuery, 
  SearchResult, 
  UploadedFile, 
  ApiResponse, 
  PaginatedResponse,
  ChatResponse
} from './types';

// API base URL - adjust this to match your FastAPI backend
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

// Configuration constants
export const DEFAULT_PAGE_SIZE = 10;
export const DEFAULT_CHAT_LIMIT = 50;

// Generic API client
class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {},
    signal?: AbortSignal
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseUrl}${endpoint}`;
    
    const defaultOptions: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      signal, // Add abort signal
    };

    try {
      const response = await fetch(url, { ...defaultOptions, ...options });
      
      // Check if request was aborted
      if (signal?.aborted) {
        throw new Error('Request was cancelled');
      }
      
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || `HTTP error! status: ${response.status}`);
      }

      return data;
    } catch (error) {
      // Don't log aborted requests as errors
      if (error instanceof Error && (
        error.message === 'Request was cancelled' || 
        error.name === 'AbortError' ||
        error.message.includes('aborted')
      )) {
        throw error;
      }
      
      console.error('API request failed:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred',
      };
    }
  }

  // Chat API methods
  async sendMessage(content: string, chatId?: string, signal?: AbortSignal): Promise<ApiResponse<ChatResponse>> {
    return this.request<ChatResponse>('/api/chat', {
      method: 'POST',
      body: JSON.stringify({ content, chatId }),
    }, signal);
  }

  async getChatHistory(chatId?: string, limit = DEFAULT_CHAT_LIMIT, signal?: AbortSignal): Promise<ApiResponse<PaginatedResponse<Message>>> {
    const params = new URLSearchParams();
    if (chatId) params.append('chatId', chatId);
    params.append('limit', limit.toString());
    
    return this.request<PaginatedResponse<Message>>(`/api/chat?${params}`, {}, signal);
  }

  async getChats(signal?: AbortSignal): Promise<ApiResponse<Chat[]>> {
    return this.request<Chat[]>('/api/chats', {}, signal);
  }

  async deleteChat(chatId: string, signal?: AbortSignal): Promise<ApiResponse<void>> {
    return this.request<void>(`/api/chats/${chatId}`, {
      method: 'DELETE',
    }, signal);
  }

  // Search API methods
  async search(query: SearchQuery, signal?: AbortSignal): Promise<ApiResponse<SearchResult[]>> {
    return this.request<SearchResult[]>('/api/search', {
      method: 'POST',
      body: JSON.stringify(query),
    }, signal);
  }

  async getAllData(pageSize: number = DEFAULT_PAGE_SIZE, pageNumber: number = 1, signal?: AbortSignal): Promise<ApiResponse<SearchResult[]>> {
    const params = new URLSearchParams();
    params.append('page_size', pageSize.toString());
    params.append('page_number', pageNumber.toString());
    return this.request<SearchResult[]>(`/api/all_data?${params}`, {}, signal);
  }

  async getObject(id: string, signal?: AbortSignal): Promise<ApiResponse<SearchResult>> {
    return this.request<SearchResult>(`/api/object/${id}`, {}, signal);
  }

  // Upload API methods
  async uploadFile(file: File, signal?: AbortSignal): Promise<ApiResponse<UploadedFile>> {
    const formData = new FormData();
    formData.append('file', file);

    return this.request<UploadedFile>('/api/upload', {
      method: 'POST',
      headers: {
        // Don't set Content-Type for FormData
      },
      body: formData,
    }, signal);
  }

  async getUploadedFiles(signal?: AbortSignal): Promise<ApiResponse<UploadedFile[]>> {
    return this.request<UploadedFile[]>('/api/upload', {}, signal);
  }

  async deleteFile(fileId: string, signal?: AbortSignal): Promise<ApiResponse<void>> {
    return this.request<void>(`/api/upload/${fileId}`, {
      method: 'DELETE',
    }, signal);
  }
}

// Create and export API client instance
export const apiClient = new ApiClient(API_BASE_URL);

// Convenience functions for common operations
export const chatApi = {
  sendMessage: (content: string, chatId?: string, signal?: AbortSignal) => apiClient.sendMessage(content, chatId, signal),
  getHistory: (chatId?: string, limit?: number, signal?: AbortSignal) => apiClient.getChatHistory(chatId, limit, signal),
  getChats: (signal?: AbortSignal) => apiClient.getChats(signal),
  deleteChat: (chatId: string, signal?: AbortSignal) => apiClient.deleteChat(chatId, signal),
};

export const searchApi = {
  search: (query: SearchQuery, signal?: AbortSignal) => apiClient.search(query, signal),
  getAllData: (pageSize?: number, pageNumber?: number, signal?: AbortSignal) => apiClient.getAllData(pageSize || DEFAULT_PAGE_SIZE, pageNumber, signal),
  getObject: (id: string, signal?: AbortSignal) => apiClient.getObject(id, signal),
};

export const uploadApi = {
  uploadFile: (file: File, signal?: AbortSignal) => apiClient.uploadFile(file, signal),
  getFiles: (signal?: AbortSignal) => apiClient.getUploadedFiles(signal),
  deleteFile: (fileId: string, signal?: AbortSignal) => apiClient.deleteFile(fileId, signal),
};
