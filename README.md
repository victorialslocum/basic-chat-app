# ChatApp - Intelligent Chat Application Template

A modern, full-stack chat application template with AI-powered conversations, semantic search, and file management capabilities. Built with Next.js frontend and FastAPI backend, integrated with Weaviate vector database and OpenAI.

**🎯 This template is designed to be easily customized for your own dataset while keeping all the core chat and search functionality intact.**

## 🚀 Core Features (No Changes Needed)

### 💬 Intelligent Chat
- **AI-Powered Conversations**: Engage in meaningful conversations with OpenAI-powered responses
- **Context-Aware**: AI responses are enhanced with relevant context from your uploaded files and existing data
- **Chat Management**: Create, manage, and organize multiple chat conversations
- **Real-time Interface**: Modern, responsive chat interface with instant message updates

### 🔍 Smart Search
- **Semantic Search**: Find information across all data using natural language
- **Advanced Filtering**: Browse all data with pagination and filtering options
- **Relevant Results**: AI-powered search that understands context and meaning

### 📁 File Management
- **Document Upload**: Upload and manage various file types (PDFs, documents, images)
- **Automatic Processing**: Files are automatically vectorized and indexed for search
- **File Organization**: View, manage, and delete uploaded files
- **Integration**: Uploaded files become part of your chat context and search results

## 🔧 Customization Guide

This template is currently configured for a **Financial Contracts** dataset. To adapt it for your own data, you'll need to modify the following components:

### 📋 Required Changes for Your Dataset

#### 1. **Backend Data Schema** (`backend/models/schemas.py`)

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

#### 2. **Frontend Type Definitions** (`frontend/app/lib/types.ts`)

**Current Financial Types:**
```typescript
export interface SearchResult {
  id: string;
  doc_id: string;
  contract_type: string;
  contract_text: string;
  author: string;
  date: string;
  contract_length: number;
}
```

**What to Change:**
- Update interface properties to match your data fields
- Modify property types as needed
- Ensure consistency with backend schema

#### 3. **Database Configuration** (`backend/config/database.py`)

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

#### 4. **Data Service Layer** (`backend/services/data_service.py`)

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

#### 5. **Frontend Display Components**

**SearchResultCard** (`frontend/app/components/search/SearchResultCard.tsx`):
```typescript
// Current financial-specific display logic
const getTypeLabel = (type: string) => {
  return type.charAt(0).toUpperCase() + type.slice(1).replace(/_/g, ' ');
};

// Current property access
{result.contract_type}
{result.contract_text}
{result.author}
{result.doc_id}
```

**Object Detail Page** (`frontend/app/object/[id]/page.tsx`):
```typescript
// Current financial-specific display
<h1 className="text-2xl font-bold text-foreground mb-2">
  {object.contract_type ? `Contract: ${object.contract_type}` : 'Document'}
</h1>

// Current property display
{object.contract_type && (
  <div>
    <h3 className="text-sm font-medium text-muted-foreground mb-2">Contract Type</h3>
    <p className="text-foreground">{object.contract_type}</p>
  </div>
)}
```

**What to Change:**
- Update property references to match your schema
- Modify display labels and formatting
- Adjust UI layout for your data structure

### 🎨 UI Customization Points

#### **Labels and Text**
- Update page titles, headings, and descriptions
- Modify button text and placeholder text
- Change navigation labels

#### **Icons and Visual Elements**
- Update icons in `SearchResultCard.tsx` and `[id]/page.tsx`
- Modify color schemes for different data types
- Adjust visual hierarchy for your data

#### **Data Display Format**
- Customize date formatting
- Modify how your data fields are displayed
- Adjust text truncation and layout

## 🚀 Quick Customization Steps

### Step 1: Define Your Data Schema
1. Identify your dataset's key fields
2. Determine data types (text, number, date, etc.)
3. Plan how you want to display the data

### Step 2: Update Backend
1. Modify `backend/models/schemas.py` with your schema
2. Update `backend/config/database.py` collection definition
3. Adjust `backend/services/data_service.py` property mapping

### Step 3: Update Frontend
1. Modify `frontend/app/lib/types.ts` with your interface
2. Update `frontend/app/components/search/SearchResultCard.tsx` display logic
3. Customize `frontend/app/object/[id]/page.tsx` detail view

### Step 4: Test and Refine
1. Test search functionality with your data
2. Verify chat context integration
3. Adjust UI/UX as needed

## 🛠️ Tech Stack

### Frontend
- **Next.js 15.4.4** - React framework with App Router
- **React 19.1.0** - Modern React with latest features
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **DaisyUI** - Component library for Tailwind
- **React Icons** - Icon library

### Backend
- **FastAPI** - Modern Python web framework
- **Uvicorn** - ASGI server
- **Pydantic** - Data validation and serialization
- **Python-multipart** - File upload handling

### Database & AI
- **Weaviate** - Vector database for semantic search
- **OpenAI** - AI language model integration
- **Vector Embeddings** - Semantic understanding of content

## 📋 Prerequisites

Before running this application, ensure you have:

- **Node.js 18+** and **npm** (for frontend)
- **Python 3.8+** and **pip** (for backend)
- **Weaviate Cloud Database** account
- **OpenAI API** key

## 🚀 Quick Start

### 1. Clone and Setup

```bash
# Clone the repository
git clone <repository-url>
cd basic-chat-app

# Setup backend
cd backend
pip install -r requirements.txt

# Setup frontend
cd ../frontend
npm install
```

### 2. Environment Configuration

Create a `.env` file in the `backend` directory:

```bash
# Backend .env file
WEAVIATE_URL=your_weaviate_cluster_url
WEAVIATE_API_KEY=your_weaviate_api_key
OPENAI_API_KEY=your_openai_api_key
```

### 3. Customize for Your Dataset

**Before starting the application, customize the components listed above for your specific dataset.**

### 4. Start the Application

**Start the Backend:**
```bash
cd backend
python start.py
# or
uvicorn api:app --host 0.0.0.0 --port 8000 --reload
```

**Start the Frontend:**
```bash
cd frontend
npm run dev
```

### 5. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs

## 🏗️ Project Structure

```
basic-chat-app/
├── backend/                 # FastAPI backend
│   ├── api.py              # Main API application
│   ├── start.py            # Startup script
│   ├── requirements.txt    # Python dependencies
│   ├── config/
│   │   └── database.py     # ⚠️ CUSTOMIZE: Weaviate collection setup
│   ├── models/
│   │   └── schemas.py      # ⚠️ CUSTOMIZE: Pydantic data models
│   ├── services/
│   │   ├── chat_service.py # ✅ Core chat functionality (no changes needed)
│   │   ├── upload_service.py # ✅ Core upload functionality (no changes needed)
│   │   └── data_service.py # ⚠️ CUSTOMIZE: Search and data operations
│   └── uploads/            # File storage directory
├── frontend/               # Next.js frontend
│   ├── app/               # App Router pages
│   │   ├── chat/          # ✅ Core chat interface (no changes needed)
│   │   ├── search/        # ✅ Core search interface (no changes needed)
│   │   ├── upload/        # ✅ Core upload interface (no changes needed)
│   │   ├── object/[id]/   # ⚠️ CUSTOMIZE: Object detail display
│   │   └── components/    # Reusable components
│   │       ├── search/
│   │       │   └── SearchResultCard.tsx # ⚠️ CUSTOMIZE: Search result display
│   │       └── ui/        # ✅ Reusable UI components (no changes needed)
│   ├── lib/
│   │   ├── api.ts         # ✅ API client functions (no changes needed)
│   │   └── types.ts       # ⚠️ CUSTOMIZE: TypeScript type definitions
│   └── package.json       # Node.js dependencies
└── README.md              # This file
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

### Backend Deployment
1. Set up a Python environment on your server
2. Install dependencies: `pip install -r requirements.txt`
3. Configure environment variables
4. Run with a production ASGI server like Gunicorn:
   ```bash
   gunicorn api:app -w 4 -k uvicorn.workers.UvicornWorker
   ```

### Frontend Deployment
1. Build the application: `npm run build`
2. Start the production server: `npm start`
3. Or deploy to Vercel/Netlify for automatic deployments

### Database Setup
1. Ensure your Weaviate cluster is running
2. The application will automatically create required collections on startup
3. Verify your custom collection exists in your cluster

## 🐛 Troubleshooting

### Common Issues

**Backend Connection Errors:**
- Verify Weaviate URL and API key
- Check OpenAI API key validity
- Ensure all environment variables are set

**Frontend Issues:**
- Clear browser cache
- Check console for JavaScript errors
- Verify API endpoint URLs in `lib/api.ts`

**File Upload Problems:**
- Check file size limits
- Verify upload directory permissions
- Ensure supported file types

**Search Not Working:**
- Verify Weaviate collections exist
- Check vector embeddings are properly generated
- Ensure your custom collection is accessible

**Customization Issues:**
- Verify schema consistency between frontend and backend
- Check that all property names match exactly
- Ensure data types are compatible

### Logs and Debugging
- Backend logs are output to console
- Frontend errors appear in browser console
- API documentation available at `/docs` for testing endpoints

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Check the troubleshooting section above
- Review the API documentation at `/docs`
- Open an issue in the repository

---

**Built with ❤️ using Next.js, FastAPI, Weaviate, and OpenAI**