# Chat Application Backend

A FastAPI-based backend for the chat application with Weaviate vector database integration and OpenAI LLM support.

## Features

- **Chat Management**: Create, retrieve, and manage chat conversations
- **AI Integration**: OpenAI-powered chat responses
- **File Upload**: Upload and manage files with vector search
- **Search**: Semantic search across chats, messages, and files
- **Weaviate Integration**: Vector database for efficient similarity search
- **Financial Contracts**: Integration with existing Financial_contracts collection

## Setup

### Prerequisites

- Python 3.8+
- Weaviate Cloud Database account
- OpenAI API key

### Installation

1. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

2. **Create .env file**:
   ```bash
   cp .env.example .env
   ```
   
   Fill in your credentials:
   ```
   WEAVIATE_URL=your_weaviate_cluster_url
   WEAVIATE_API_KEY=your_weaviate_api_key
   OPENAI_API_KEY=your_openai_api_key
   ```

3. **Initialize collections**:
   The application will automatically create the required Weaviate collections on startup:
   - `Chats`: Chat conversations metadata
   - `messages`: Individual chat messages
   - `Financial_contracts`: Existing collection for contracts and uploaded files

### Running the Application

**Option 1: Using the startup script**:
```bash
python start.py
```

**Option 2: Direct uvicorn**:
```bash
uvicorn api:app --host 0.0.0.0 --port 8000 --reload
```

The API will be available at:
- **API**: http://localhost:8000
- **Documentation**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## API Endpoints

### Chat Endpoints

- `POST /api/chat` - Send a message and get AI response
- `GET /api/chat` - Get chat history with pagination
- `GET /api/chat/{chat_id}` - Get specific chat with all messages
- `GET /api/chats` - Get all chats

### Search Endpoints

- `POST /api/search` - Search across all collections (chats, messages, financial contracts)

### Upload Endpoints

- `POST /api/upload` - Upload a file
- `GET /api/upload` - Get all uploaded files
- `DELETE /api/upload/{file_id}` - Delete a file

### File Serving

- `GET /uploads/{file_path}` - Serve uploaded files

## Database Schema

### Chats Collection
- `id`: Unique chat identifier
- `title`: Chat title
- `lastMessage`: Last message content
- `messageCount`: Number of messages
- `createdAt`: Creation timestamp
- `updatedAt`: Last update timestamp

### Messages Collection
- `id`: Unique message identifier
- `chatId`: Reference to chat
- `content`: Message content
- `sender`: "user" or "assistant"
- `timestamp`: Message timestamp

### Financial_contracts Collection
The existing Financial_contracts collection is used for both original contracts and uploaded files:

**Original Contracts:**
- `doc_id`: Document identifier
- `contract_type`: Type of contract
- `date`: Contract date
- `author`: Contract author
- `contract_text`: Full contract text
- `contract_length`: Contract length

**Uploaded Files (additional fields):**
- `original_filename`: Original file name
- `file_size`: File size in bytes
- `file_type`: MIME type
- `file_url`: File access URL
- `uploaded_at`: Upload timestamp
- `is_uploaded_file`: Boolean flag to identify uploaded files

## Integration with Financial Contracts

The application integrates with your existing `Financial_contracts` collection, allowing users to:

1. **Search contracts**: Query the financial contracts using natural language
2. **Chat about contracts**: Ask questions about contract content and get AI responses
3. **Upload files**: Upload new documents that are stored in the same collection
4. **Cross-reference**: Search across both original contracts and uploaded files

When files are uploaded, they are automatically:
- Stored in the `Financial_contracts` collection with additional metadata
- Vectorized for semantic search
- Made available for chat conversations and search queries

## Development

### Project Structure

```
backend/
├── api.py                 # Main FastAPI application
├── start.py              # Startup script
├── requirements.txt      # Python dependencies
├── config/
│   └── database.py      # Weaviate connection and collection setup
├── models/
│   └── schemas.py       # Pydantic models and data schemas
├── services/
│   ├── chat_service.py  # Chat and message management
│   ├── upload_service.py # File upload and management
│   └── data_service.py  # Search and data operations
└── uploads/             # File storage directory (created automatically)
```

### Adding New Features

1. **New API endpoints**: Add to `api.py`
2. **New services**: Create in `services/` directory
3. **New models**: Add to `models/schemas.py`
4. **Database changes**: Update `config/database.py`

### Testing

The API includes automatic documentation at `/docs` where you can test all endpoints interactively.

## Troubleshooting

### Common Issues

1. **Connection to Weaviate fails**:
   - Check your `WEAVIATE_URL` and `WEAVIATE_API_KEY`
   - Ensure your Weaviate cluster is running

2. **OpenAI API errors**:
   - Verify your `OPENAI_API_KEY` is valid
   - Check your OpenAI account has sufficient credits

3. **Collection creation fails**:
   - Ensure you have write permissions to your Weaviate cluster
   - Check that the collection names don't conflict with existing ones

4. **File upload issues**:
   - Ensure the `uploads/` directory is writable
   - Check file size limits

5. **Financial_contracts collection not found**:
   - Ensure the Financial_contracts collection exists in your Weaviate cluster
   - The collection should have the schema shown in the documentation

### Logs

The application logs to stdout. Check the console output for detailed error messages and debugging information.
