import uuid
import os
from datetime import datetime, timezone
from typing import List, Optional
from config.database import connect_to_weaviate
from models.schemas import UploadedFile, FileStatus
from weaviate.classes.query import Filter

class UploadService:
    def __init__(self):
        self.client = None
        self.contracts_collection = None
        self.upload_dir = "uploads"
        self._initialized = False
        
        # Create upload directory if it doesn't exist
        if not os.path.exists(self.upload_dir):
            os.makedirs(self.upload_dir)

    async def initialize(self):
        """Initialize the async client and collections."""
        if self._initialized:
            return
        
        self.client = await connect_to_weaviate()
        self.contracts_collection = self.client.collections.get("Financial_contracts")
        self._initialized = True

    def upload_file(self, file_content: bytes, filename: str, content_type: str) -> Optional[UploadedFile]:
        """Upload a file and store it in the Financial_contracts collection."""
        try:
            file_id = str(uuid.uuid4())
            now = datetime.now(timezone.utc)
            
            # Save file to disk
            file_path = os.path.join(self.upload_dir, f"{file_id}_{filename}")
            with open(file_path, "wb") as f:
                f.write(file_content)
            
            # Extract text content (basic implementation)
            content = self.extract_text_content(file_content, content_type)
            
            # Determine contract type based on file extension
            contract_type = self.get_contract_type_from_filename(filename)
            
            # Create contract data for Financial_contracts collection
            contract_data = {
                "doc_id": file_id,
                "contract_type": contract_type,
                "date": now,
                "author": "Uploaded File",
                "contract_text": content,
                "contract_length": len(content),
                # Additional metadata for uploaded files
                "original_filename": filename,
                "file_size": len(file_content),
                "file_type": content_type,
                "file_url": f"/uploads/{file_id}_{filename}",
                "uploaded_at": now,
                "is_uploaded_file": True
            }
            
            # Store in Financial_contracts collection
            self.contracts_collection.data.insert(contract_data)
            
            return UploadedFile(
                id=file_id,
                name=filename,
                size=len(file_content),
                type=content_type,
                url=f"/uploads/{file_id}_{filename}",
                uploadedAt=now,
                status=FileStatus.COMPLETED
            )
        except Exception as e:
            print(f"Error uploading file: {e}")
            return None

    async def get_files(self) -> List[UploadedFile]:
        """Get all uploaded files from the Financial_contracts collection."""
        try:
            # Query for uploaded files only
            response = await self.contracts_collection.query.fetch_objects(
                filters=Filter.by_property("is_uploaded_file").equal(True),
                limit=100
            )
            
            files = []
            for obj in response.objects:
                file = UploadedFile(
                    id=obj.properties["doc_id"],
                    name=obj.properties["original_filename"],
                    size=obj.properties["file_size"],
                    type=obj.properties["file_type"],
                    url=obj.properties["file_url"],
                    uploadedAt=obj.properties["uploaded_at"],
                    status=FileStatus.COMPLETED
                )
                files.append(file)
            
            # Sort by uploadedAt descending
            files.sort(key=lambda x: x.uploadedAt, reverse=True)
            return files
        except Exception as e:
            print(f"Error getting files: {e}")
            return []

    async def delete_file(self, file_id: str) -> bool:
        """Delete a file from the Financial_contracts collection."""
        try:
            # Get file info
            response = await self.contracts_collection.query.fetch_objects(
                filters=Filter.by_property("doc_id").equal(file_id)
            )
            
            if not response.objects:
                return False
            
            file_obj = response.objects[0]
            file_path = file_obj.properties["file_url"].replace("/uploads/", "")
            full_path = os.path.join(self.upload_dir, file_path)
            
            # Delete from disk
            if os.path.exists(full_path):
                os.remove(full_path)
            
            # Delete from Financial_contracts collection
            await self.contracts_collection.data.delete_many(
                filters=Filter.by_property("doc_id").equal(file_id)
            )
            
            return True
        except Exception as e:
            print(f"Error deleting file: {e}")
            return False

    async def get_file(self, file_id: str) -> Optional[UploadedFile]:
        """Get a specific file by ID from the Financial_contracts collection."""
        try:
            response = await self.contracts_collection.query.fetch_objects(
                filters=Filter.by_property("doc_id").equal(file_id)
            )
            
            if not response.objects:
                return None
            
            obj = response.objects[0]
            return UploadedFile(
                id=obj.properties["doc_id"],
                name=obj.properties["original_filename"],
                size=obj.properties["file_size"],
                type=obj.properties["file_type"],
                url=obj.properties["file_url"],
                uploadedAt=obj.properties["uploaded_at"],
                status=FileStatus.COMPLETED
            )
        except Exception as e:
            print(f"Error getting file: {e}")
            return None

    def extract_text_content(self, file_content: bytes, content_type: str) -> str:
        """Extract text content from file (basic implementation)."""
        try:
            # For now, just return a placeholder
            # In a real implementation, you'd use libraries like:
            # - PyPDF2 for PDFs
            # - python-docx for Word documents
            # - openpyxl for Excel files
            # - etc.
            
            if content_type.startswith("text/"):
                return file_content.decode("utf-8", errors="ignore")
            elif content_type == "application/pdf":
                return f"[PDF Content - {len(file_content)} bytes]"
            elif content_type in ["application/vnd.openxmlformats-officedocument.wordprocessingml.document", 
                                "application/msword"]:
                return f"[Word Document Content - {len(file_content)} bytes]"
            else:
                return f"[File Content - {len(file_content)} bytes]"
        except Exception as e:
            print(f"Error extracting text content: {e}")
            return f"[Error extracting content - {len(file_content)} bytes]"

    def get_contract_type_from_filename(self, filename: str) -> str:
        """Determine contract type based on file extension."""
        extension = filename.lower().split('.')[-1] if '.' in filename else ''
        
        type_mapping = {
            'pdf': 'PDF Document',
            'doc': 'Word Document',
            'docx': 'Word Document',
            'txt': 'Text Document',
            'csv': 'Spreadsheet',
            'xlsx': 'Excel Spreadsheet',
            'xls': 'Excel Spreadsheet',
            'json': 'JSON Document',
            'xml': 'XML Document',
            'html': 'HTML Document',
            'htm': 'HTML Document'
        }
        
        return type_mapping.get(extension, 'Document')

# Create global instance
upload_service = UploadService()
