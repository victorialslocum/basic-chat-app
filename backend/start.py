#!/usr/bin/env python3
"""
Startup script for the Chat Application Backend
"""

import os
import sys
from pathlib import Path

# Add the current directory to Python path
sys.path.append(str(Path(__file__).parent))

def main():
    """Main startup function."""
    print("🚀 Starting Chat Application Backend...")
    
    # Check if .env file exists
    env_file = Path(__file__).parent / ".env"
    if not env_file.exists():
        print("❌ .env file not found!")
        print("Please create a .env file with the following variables:")
        print("WEAVIATE_URL=your_weaviate_url")
        print("WEAVIATE_API_KEY=your_weaviate_api_key")
        print("OPENAI_API_KEY=your_openai_api_key")
        return
    
    # Import and run the API
    try:
        from api import app
        import uvicorn
        
        print("✅ Backend initialized successfully!")
        print("📡 Starting server on http://localhost:8000")
        print("📚 API documentation available at http://localhost:8000/docs")
        
        uvicorn.run(
            app, 
            host="0.0.0.0", 
            port=8000,
            reload=True  # Enable auto-reload for development
        )
    except Exception as e:
        print(f"❌ Failed to start backend: {e}")
        return

if __name__ == "__main__":
    main()
