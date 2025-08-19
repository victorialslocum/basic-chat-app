import uuid
from datetime import datetime, timezone
from typing import List, Optional
from config.database import connect_to_weaviate
from models.schemas import Chat, Message, SenderType, SearchResult
from weaviate.classes.query import Filter
from weaviate.classes.generate import GenerativeConfig, GenerativeParameters


class ChatService:
    def __init__(self):
        # Initialize without async operations
        self.client = None
        self.chats_collection = None
        self.messages_collection = None
        self.collection = None
        self._initialized = False

    async def initialize(self):
        """Initialize the async client and collections."""
        if self._initialized:
            return
        
        self.client = await connect_to_weaviate()
        self.chats_collection = self.client.collections.get("Chats")
        self.messages_collection = self.client.collections.get("Messages")
        self.collection = self.client.collections.get("Financial_contracts")
        self._initialized = True

    async def create_chat(self, title: str) -> Chat:
        """Create a new chat conversation."""
        await self.initialize()
        
        chat_id = uuid.uuid4()
        now = datetime.now(timezone.utc)
        
        chat_data = {
            "title": title,
            "createdAt": now,
            "updatedAt": now,
            "length": 0
        }
        
        await self.chats_collection.data.insert(properties=chat_data, uuid=chat_id)
        
        return Chat(
            id=str(chat_id),
            title=title,
            messages=[],
            createdAt=now,
            updatedAt=now,
            length=0
        )

    async def get_chats(self) -> List[Chat]:
        """Get all chats."""
        await self.initialize()
        
        try:
            # Use fetch_objects instead of iterator for async client
            response = await self.chats_collection.query.fetch_objects(limit=100)
            chats = []
            
            for obj in response.objects:
                chat = Chat(
                    id=str(obj.uuid),
                    title=obj.properties["title"],
                    messages=[],  # Don't load messages for list view
                    createdAt=obj.properties["createdAt"],
                    updatedAt=obj.properties["updatedAt"],
                    length=obj.properties["length"]
                )
                chats.append(chat)
            
            # Sort by updatedAt descending
            chats.sort(key=lambda x: x.updatedAt, reverse=True)
            return chats
        except Exception as e:
            print(f"Error getting chats: {e}")
            return []

    async def add_message(self, chat_id: str, content: str, sender: SenderType, sources: List[SearchResult] = [] ) -> Optional[Message]:
        """Add a message to a chat."""
        await self.initialize()
        
        try:
            message_id = uuid.uuid4()
            now = datetime.now(timezone.utc)
            
            # Convert SearchResult objects to dictionaries for Weaviate storage
            if sources:
                sources_dict = [{"source_id": source.id, "doc_id": source.doc_id, "contract_type": source.contract_type, "contract_text": source.contract_text, "author": source.author, "date": source.date, "contract_length": source.contract_length} for source in sources]
            else:
                # Pass empty list when no sources
                sources_dict = []
            
            message_data = {
                "chatId": chat_id,
                "content": content,
                "sender": sender.value,
                "timestamp": now,
                "sources": sources_dict
            }
            
            # Insert message
            try:
                await self.messages_collection.data.insert(properties=message_data, uuid=message_id)
            except Exception as e:
                print(f"Error inserting message: {e}")
                return None

            # Update chat data
            try:
                chat_obj = await self.chats_collection.query.fetch_object_by_id(chat_id)
                chat_length = chat_obj.properties["length"] + 1

                await self.chats_collection.data.update(
                    uuid=chat_id,
                    properties={"updatedAt": now, "length": chat_length}
                )
            except Exception as e:
                print(f"Error fetching chat object: {e}")
                return None
            
            return Message(
                id=str(message_id),
                content=content,
                sender=sender,
                timestamp=now,
                chatId=chat_id,
                sources=sources
            )
        except Exception as e:
            print(f"Error adding message: {e}")
            return None

    async def get_chat_history(self, chat_id: str, limit: int = 50) -> List[Message]:
        """Get chat history with pagination."""
        await self.initialize()
        
        try:
            response = await self.messages_collection.query.fetch_objects(
                filters=Filter.by_property("chatId").equal(chat_id),
                limit=limit
            )
            
            messages = []
            for obj in response.objects:
                # Convert stored source dictionaries back to SearchResult objects
                sources = []
                if obj.properties.get("sources"):
                    for source_dict in obj.properties["sources"]:
                        sources.append(SearchResult(id=source_dict["source_id"], doc_id=source_dict["doc_id"], contract_type=source_dict["contract_type"], contract_text=source_dict["contract_text"], author=source_dict["author"], date=source_dict["date"], contract_length=source_dict["contract_length"]))
                
                messages.append(Message(
                    id=str(obj.uuid),
                    content=obj.properties["content"],
                    sender=SenderType(obj.properties["sender"]),
                    timestamp=obj.properties["timestamp"],
                    chatId=obj.properties["chatId"],
                    sources=sources
                ))
            
            # Sort by timestamp
            messages.sort(key=lambda x: x.timestamp)
            return messages
        except Exception as e:
            print(f"Error getting chat history: {e}")
            return []

    async def generate_ai_response(self, user_message: str, context: str = "") -> tuple[str, list]:
        """Generate AI response using the Query Agent."""
        try:
            await self.initialize()

            prompt = f"You are a helpful assistant, answer the users question based on the context provided. Previous messages: {context}. The user asked: {user_message}"
            
            # Use the Query Agent to get a response
            response = await self.collection.generate.near_text(
                query=user_message,
                grouped_task=prompt,
                limit=5,
                generative_provider=GenerativeConfig.openai()
            )

            sources = []

            for obj in response.objects:
                sources.append(SearchResult(
                    id=str(obj.uuid),
                    doc_id=obj.properties["doc_id"],
                    contract_type=obj.properties["contract_type"],
                    contract_text=obj.properties["contract_text"],
                    date=obj.properties["date"],
                    author=obj.properties["author"],
                    contract_length=int(obj.properties["contract_length"])
                ))

            return response.generative.text, sources
            
        except Exception as e:
            print(f"Error generating AI response: {e}")
            return "I apologize, but I'm having trouble processing your request right now.", []

    async def delete_chat(self, chat_id: str):
        """Delete a chat."""
        await self.initialize()
        
        try:
            await self.chats_collection.data.delete_by_id(uuid=chat_id)
            print(f"Chat {chat_id} deleted")
            await self.messages_collection.data.delete_many(where=Filter.by_property("chatId").equal(chat_id))
            print(f"Messages for chat {chat_id} deleted")
            return True
        except Exception as e:
            print(f"Error deleting chat: {e}")
            return False
        

# Create global instance
chat_service = ChatService()
