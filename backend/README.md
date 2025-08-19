# ChatApp Backend - FastAPI Template

A FastAPI-based backend for the intelligent chat application with Weaviate vector database integration and OpenAI LLM support. This template is designed to be easily customized for your own dataset while maintaining all core chat and search functionality.

**🎯 This backend template works seamlessly with any dataset - just customize the data schema and collection configuration to match your data structure.**

## 🚀 Core Features (No Changes Needed)

### 💬 Chat Management
- **Chat Operations**: Create, retrieve, and manage chat conversations
- **Message Handling**: Store and retrieve chat messages with context
- **AI Integration**: OpenAI-powered chat responses with context enhancement
- **Chat History**: Persistent chat history with pagination and filtering

### 🔍 Search & Data Operations
- **Semantic Search**: Natural language search across your data
- **Vector Search**: Efficient similarity search using Weaviate
- **Data Retrieval**: Paginated data access with filtering
- **Context Enhancement**: AI responses enhanced with relevant data context

### 📁 File Management
- **File Upload**: Upload and manage various file types
- **Automatic Processing**: Files are automatically vectorized and indexed
- **File Storage**: Secure file storage with metadata tracking
- **File Integration**: Uploaded files become part of chat context

### 🗄️ Database Integration
- **Weaviate Integration**: Vector database for efficient similarity search
- **Collection Management**: Automatic collection creation and management
- **Data Persistence**: Reliable data storage and retrieval
- **Scalable Architecture**: Designed for production workloads

## 🔧 Customization Guide

This backend is currently configured for a **Financial Contracts** dataset. To adapt it for your own data, you'll need to modify the following components:

### 📋 Required Changes for Your Dataset

#### 1. **Data Schema** (`models/schemas.py`)

**Current Financial Schema:**
```python
class SearchResult(BaseModel):
    id: str
    doc_id: int
    contract_type: str
    contract_text: str
    date: datetime
    author: str
    contract_length: int

class FinancialContractCollection(BaseModel):
    id: str
    doc_id: int
    contract_type: str
    contract_text: str
    author: str
    date: datetime
    contract_length: int
```

**What to Change:**
- Update field names to match your dataset
- Modify data types as needed
- Add/remove fields based on your data structure
- Ensure consistency with your Weaviate collection schema

#### 2. **Database Configuration** (`config/database.py`)

**Current Collection Setup:**
```python
await client.collections.create(
    name='Financial_contracts',
    properties=[
        wc.Property(name="doc_id", data_type=wc.DataType.NUMBER),
        wc.Property(name="contract_type", data_type=wc.DataType.TEXT),
        wc.Property(name="contract_text", data_type=wc.DataType.TEXT),
        wc.Property(name="author", data_type=wc.DataType.TEXT),
        wc.Property(name="date", data_type=wc.DataType.DATE),
        wc.Property(name="contract_length", data_type=wc.DataType.NUMBER),
    ],
    vector_config=wc.Configure.Vectors.text2vec_weaviate(),
    generative_config=wc.Configure.Generative.openai()
)
```

**What to Change:**
- Update collection name (e.g., `'Your_Dataset'`)
- Modify property definitions to match your schema
- Adjust vectorization settings if needed
- Update any collection-specific configurations

#### 3. **Data Service Layer** (`services/data_service.py`)

**Current Implementation:**
```python
async def search_collection(query: str, limit: int = 10) -> List[SearchResult]:
    # ... searches "Financial_contracts" collection
    for obj in response.objects:
        all_results.append(SearchResult(
            id=str(obj.uuid),
            doc_id=obj.properties["doc_id"],
            contract_type=obj.properties["contract_type"],
            contract_text=obj.properties["contract_text"],
            author=obj.properties["author"],
            date=obj.properties["date"],
            contract_length=obj.properties["contract_length"]
        ))
```

**What to Change:**
- Update collection name references
- Modify property mapping to match your schema
- Adjust search logic if needed
- Update any data transformation logic

#### 4. **API Endpoints** (`api.py`)

**Current Endpoints:**
- `POST /api/search` - Search across Financial_contracts collection
- `GET /api/data` - Get all data from Financial_contracts collection

**What to Change:**
- Update endpoint descriptions to reflect your dataset
- Modify response models if needed
- Adjust any dataset-specific logic

### 🎯 Customization Points

#### **Collection Names**
- Update all references to `'Financial_contracts'` to your collection name
- Ensure consistency across all files
- Update any hardcoded collection references

#### **Property Mapping**
- Map your data fields to the appropriate Weaviate data types
- Ensure all required fields are included
- Add any optional fields your dataset needs

#### **Search Logic**
- Customize search behavior for your data
- Adjust relevance scoring if needed
- Modify filtering options

## 🚀 Quick Customization Steps

### Step 1: Define Your Data Schema
1. Identify your dataset's key fields
2. Determine data types (text, number, date, etc.)
3. Plan your Weaviate collection structure

### Step 2: Update Backend Schema
1. Modify `models/schemas.py` with your data models
2. Update `config/database.py` collection definition
3. Adjust `services/data_service.py` property mapping

### Step 3: Test and Validate
1. Test collection creation
2. Verify data insertion and retrieval
3. Test search functionality
4. Validate API endpoints

### Step 4: Deploy and Monitor
1. Deploy to your environment
2. Monitor logs for any issues
3. Test with real data

## 🛠️ Tech Stack

### Backend Framework
- **FastAPI** - Modern Python web framework
- **Uvicorn** - ASGI server for production
- **Pydantic** - Data validation and serialization
- **Python-multipart** - File upload handling

### Database & AI
- **Weaviate** - Vector database for semantic search
- **OpenAI** - AI language model integration
- **Vector Embeddings** - Semantic understanding of content

### Development Tools
- **Python 3.8+** - Modern Python with async support
- **Alembic** - Database migration management
- **Pytest** - Testing framework

## 📋 Prerequisites

Before running this backend, ensure you have:

- **Python 3.8+** and **pip**
- **Weaviate Cloud Database** account
- **OpenAI API** key
- **Virtual environment** (recommended)

## 🚀 Quick Start

### 1. Setup Environment

```bash
# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt
```

### 2. Environment Configuration

Create a `.env` file in the backend directory:

```bash
# Backend .env file
WEAVIATE_URL=your_weaviate_cluster_url
WEAVIATE_API_KEY=your_weaviate_api_key
OPENAI_API_KEY=your_openai_api_key
```

### 3. Customize for Your Dataset

**Before starting the application, customize the components listed above for your specific dataset.**

### 4. Start the Application

```bash
# Development mode
uvicorn api:app --host 0.0.0.0 --port 8000 --reload

# Or use the startup script
python start.py
```

### 5. Access the API

- **API**: http://localhost:8000
- **Documentation**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## 🏗️ Project Structure

```
backend/
├── api.py                 # ✅ Main FastAPI application (no changes needed)
├── start.py              # ✅ Startup script (no changes needed)
├── requirements.txt      # ✅ Python dependencies (no changes needed)
├── config/
│   └── database.py      # ⚠️ CUSTOMIZE: Weaviate collection setup
├── models/
│   └── schemas.py       # ⚠️ CUSTOMIZE: Pydantic data models
├── services/
│   ├── chat_service.py  # ✅ Core chat functionality (no changes needed)
│   ├── upload_service.py # ✅ Core upload functionality (no changes needed)
│   └── data_service.py  # ⚠️ CUSTOMIZE: Search and data operations
└── uploads/             # ✅ File storage directory (no changes needed)
```

**Legend:**
- ✅ **No changes needed** - Core functionality that works with any dataset
- ⚠️ **Customize required** - Components specific to your dataset

## 🔧 API Endpoints

### Chat Endpoints (No Changes Needed)
- `POST /api/chat` - Send message and get AI response
- `GET /api/chat` - Get chat history with pagination
- `GET /api/chat/{chat_id}` - Get specific chat with messages
- `GET /api/chats` - Get all chats

### Search Endpoints (Customize Collection Names)
- `POST /api/search` - Search across your custom collection
- `GET /api/data` - Get all data with pagination

### Upload Endpoints (No Changes Needed)
- `POST /api/upload` - Upload a file
- `GET /api/upload` - Get all uploaded files
- `DELETE /api/upload/{file_id}` - Delete a file

### File Serving (No Changes Needed)
- `GET /uploads/{file_path}` - Serve uploaded files

## 🗄️ Database Schema

### Chats Collection (No Changes Needed)
- `id`: Unique chat identifier
- `title`: Chat title
- `lastMessage`: Last message content
- `messageCount`: Number of messages
- `createdAt`: Creation timestamp
- `updatedAt`: Last update timestamp

### Messages Collection (No Changes Needed)
- `id`: Unique message identifier
- `chatId`: Reference to chat
- `content`: Message content
- `sender`: "user" or "assistant"
- `timestamp`: Message timestamp
- `sources`: Reference sources for AI responses

### Your Custom Collection (Customize Required)
**Current Financial_contracts Schema:**
- `doc_id`: Document identifier
- `contract_type`: Type of contract
- `date`: Contract date
- `author`: Contract author
- `contract_text`: Full contract text
- `contract_length`: Contract length

**Replace with your schema fields as needed.**

## 🔒 Security & Configuration

### Environment Variables
- `WEAVIATE_URL`: Your Weaviate cluster URL
- `WEAVIATE_API_KEY`: Weaviate API key for authentication
- `OPENAI_API_KEY`: OpenAI API key for AI responses

### CORS Configuration
The backend is configured to allow all origins for development. For production, update the CORS settings in `api.py`.

### File Upload Security
- Files are stored in a dedicated `uploads/` directory
- File types and sizes can be configured
- Automatic cleanup of temporary files

## 🚀 Deployment

### Production Setup
1. Set up a Python environment on your server
2. Install dependencies: `pip install -r requirements.txt`
3. Configure environment variables
4. Run with a production ASGI server like Gunicorn:
   ```bash
   gunicorn api:app -w 4 -k uvicorn.workers.UvicornWorker
   ```

### Docker Deployment
1. Build the Docker image
2. Configure environment variables
3. Run the container with proper networking

### Database Setup
1. Ensure your Weaviate cluster is running
2. The application will automatically create required collections on startup
3. Verify your custom collection exists in your cluster

## 🐛 Troubleshooting

### Common Issues

**Connection to Weaviate fails:**
- Check your `WEAVIATE_URL` and `WEAVIATE_API_KEY`
- Ensure your Weaviate cluster is running
- Verify network connectivity

**OpenAI API errors:**
- Verify your `OPENAI_API_KEY` is valid
- Check your OpenAI account has sufficient credits
- Ensure the API key has the required permissions

**Collection creation fails:**
- Ensure you have write permissions to your Weaviate cluster
- Check that the collection names don't conflict with existing ones
- Verify your schema is valid

**File upload issues:**
- Ensure the `uploads/` directory is writable
- Check file size limits
- Verify supported file types

**Customization Issues:**
- Verify schema consistency between frontend and backend
- Check that all property names match exactly
- Check that all property types match with what your database schema is
- Test with sample data before production

### Logs and Debugging
- The application logs to stdout
- Check the console output for detailed error messages
- Use the API documentation at `/docs` for testing endpoints
- Enable debug mode for more verbose logging

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

**Built with ❤️ using FastAPI, Weaviate, and OpenAI**
