from fastapi import FastAPI, HTTPException, UploadFile, File, Form, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
import uvicorn
import os
from typing import List, Optional
from datetime import datetime, timezone

# Import our services and models
from services.chat_service import chat_service
from services.upload_service import upload_service
from services.data_service import search_collection, return_all_data, get_object
from models.schemas import (
    SendMessageRequest, SearchRequest, 
    ApiResponse, SenderType, FileStatus
)
from config.database import initialize_collections

# Initialize FastAPI app
app = FastAPI(title="Chat Application API", version="1.0.0")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount static files for uploads
if os.path.exists("uploads"):
    app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

# Initialize collections on startup
@app.on_event("startup")
async def startup_event():
    try:
        await initialize_collections()
        print("Collections initialized successfully")
    except Exception as e:
        print(f"Error initializing collections: {e}")

@app.get("/")
def read_root():
    return {"message": "Chat Application API", "version": "1.0.0"}

# Chat API endpoints
@app.post("/api/chat", response_model=ApiResponse)
async def send_message(request: SendMessageRequest):
    """Send a message and get AI response."""
    try:
        # If no chatId provided, create a new chat
        if not request.chatId:
            print("Creating new chat")
            title = f"{datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M')}: {request.content[:20]}"
            chat = await chat_service.create_chat(title)
            chat_id = chat.id
        else:
            print("Using existing chat")
            chat_id = request.chatId
        
        # Add user message
        user_message = await chat_service.add_message(
            chat_id, 
            request.content, 
            SenderType.USER,
            []
        )
        
        if not user_message:
            raise HTTPException(status_code=500, detail="Failed to save user message")
        
        # Generate AI response using Query Agent
        ai_response_text, sources = await chat_service.generate_ai_response(request.content)
        
        # Add AI response
        ai_message = await chat_service.add_message(
            chat_id, 
            ai_response_text, 
            SenderType.ASSISTANT,
            sources
        )
        
        if not ai_message:
            raise HTTPException(status_code=500, detail="Failed to save AI response")
        
        return ApiResponse(
            success=True,
            data={
                "message": ai_message,
                "chatId": chat_id,
                "sources": sources or []  # Include sources in response
            }
        )
    except Exception as e:
        return ApiResponse(
            success=False,
            error=str(e)
        )

@app.get("/api/chat", response_model=ApiResponse)
async def get_chat_history(
    chatId: Optional[str] = Query(None),
    limit: int = Query(50, ge=1, le=100)
):
    """Get chat history."""
    try:
        if chatId:
            messages = await chat_service.get_chat_history(chatId, limit)
            return ApiResponse(
                success=True,
                data={
                    "data": [msg for msg in messages],
                    "total": len(messages),
                    "page": 1,
                    "limit": limit,
                    "hasMore": len(messages) == limit,
                }
            )
        else:
            # Return empty response if no chatId provided
            return ApiResponse(
                success=True,
                data={
                    "data": [],
                    "total": 0,
                    "page": 1,
                    "limit": limit,
                    "hasMore": False
                }
            )
    except Exception as e:
        return ApiResponse(
            success=False,
            error=str(e)
        )

@app.get("/api/chats", response_model=ApiResponse)
async def get_chats():
    """Get all chats."""
    try:
        chats = await chat_service.get_chats()
        return ApiResponse(
            success=True,
            data=[chat for chat in chats]
        )
    except Exception as e:
        return ApiResponse(
            success=False,
            error=str(e)
        )
    
@app.delete("/api/chats/{chat_id}", response_model=ApiResponse)
async def delete_chat(chat_id: str):
    """Delete a chat."""
    try:
        success = await chat_service.delete_chat(chat_id)
        return ApiResponse(success=success, message="Chat deleted successfully" if success else "Failed to delete chat")
    except Exception as e:
        return ApiResponse(success=False, error=str(e))

@app.get("/api/all_data", response_model=ApiResponse)
async def get_all_data(page_size: int, page_number: int):
    """Get all data."""
    try:
        data = await return_all_data(page_size, page_number)
        return ApiResponse(success=True, data=data)

    except Exception as e:
        return ApiResponse(
            success=False,
            error=str(e)
        )
    
@app.get("/api/object/{id}", response_model=ApiResponse)
async def get_object_by_id(id: str):
    """Get an object by ID."""
    try:
        data = await get_object(id)
        return ApiResponse(success=True, data=data)
    except Exception as e:
        return ApiResponse(
            success=False,
            error=str(e)
        )

# Search API endpoints
@app.post("/api/search", response_model=ApiResponse)
async def search(request: SearchRequest):
    """Search across all collections."""
    try:
        results = await search_collection(request.query)
        
        return ApiResponse(
            success=True,
            data=[result for result in results]
        )
    except Exception as e:
        return ApiResponse(
            success=False,
            error=str(e)
        )

# Upload API endpoints
@app.post("/api/upload", response_model=ApiResponse)
async def upload_file(file: UploadFile = File(...)):
    """Upload a file."""
    try:
        if not file:
            raise HTTPException(status_code=400, detail="No file provided")
        
        # Read file content
        file_content = await file.read()
        
        # Upload file
        uploaded_file = upload_service.upload_file(
            file_content=file_content,
            filename=file.filename,
            content_type=file.content_type or "application/octet-stream"
        )
        
        if not uploaded_file:
            raise HTTPException(status_code=500, detail="Failed to upload file")
        
        return ApiResponse(
            success=True,
            data=uploaded_file
        )
    except Exception as e:
        return ApiResponse(
            success=False,
            error=str(e)
        )

@app.get("/api/upload", response_model=ApiResponse)
async def get_uploaded_files():
    """Get all uploaded files."""
    try:
        files = upload_service.get_files()
        return ApiResponse(
            success=True,
            data=[file for file in files]
        )
    except Exception as e:
        return ApiResponse(
            success=False,
            error=str(e)
        )

@app.delete("/api/upload/{file_id}", response_model=ApiResponse)
async def delete_file(file_id: str):
    """Delete a file."""
    try:
        success = upload_service.delete_file(file_id)
        if not success:
            raise HTTPException(status_code=404, detail="File not found")
        
        return ApiResponse(
            success=True,
            message="File deleted successfully"
        )
    except Exception as e:
        return ApiResponse(
            success=False,
            error=str(e)
        )

# File serving endpoint
@app.get("/uploads/{file_path:path}")
async def serve_file(file_path: str):
    """Serve uploaded files."""
    full_path = os.path.join("uploads", file_path)
    if os.path.exists(full_path):
        return FileResponse(full_path)
    else:
        raise HTTPException(status_code=404, detail="File not found")

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
    