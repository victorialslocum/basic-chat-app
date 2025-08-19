import weaviate
from weaviate.classes.init import Auth
import weaviate.classes.config as wc
import os
import dotenv



dotenv.load_dotenv()

WEAVIATE_URL = os.getenv("WEAVIATE_URL")
WEAVIATE_API_KEY = os.getenv("WEAVIATE_API_KEY")
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")

async def connect_to_weaviate():
    """
    Connects to the Weaviate database.
    """

    headers = {
        "X-OpenAI-Api-Key": os.getenv("OPENAI_API_KEY")
    }  

    client = weaviate.use_async_with_weaviate_cloud(
        cluster_url=os.getenv("WEAVIATE_URL"), 
        auth_credentials=Auth.api_key(
            os.getenv("WEAVIATE_API_KEY")
        ),
        headers=headers,
    )
    await client.connect()

    if await client.is_live():
        return client
    else:
        raise Exception("Failed to connect to Weaviate")

async def create_collection():
    """
    Creates the collection and data schema for the Weaviate database.
    """

    client = await connect_to_weaviate()

    # Check if collection already exists
    if await client.collections.exists("Financial_contracts"):
        print("Financial_contracts collection already exists")
        return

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
        # Define the vectorizer module
        vector_config=wc.Configure.Vectors.text2vec_weaviate(),
        # Define the generative module
        generative_config=wc.Configure.Generative.openai()
    )
    print("Financial_contracts collection created successfully")

async def create_chats_collection():
    """
    Creates the chats collection for storing chat conversations.
    """
    client = await connect_to_weaviate()
    
    # Check if collection already exists
    if await client.collections.exists("Chats"):
        print("Chats collection already exists")
        return
    
    await client.collections.create(
        name="Chats",
        properties=[
            wc.Property(name="title", data_type=wc.DataType.TEXT, skip_vectorization=True),
            wc.Property(name="createdAt", data_type=wc.DataType.DATE, skip_vectorization=True),
            wc.Property(name="updatedAt", data_type=wc.DataType.DATE, skip_vectorization=True),
            wc.Property(name="length", data_type=wc.DataType.NUMBER, skip_vectorization=True),
        ],
    )
    print("Chats collection created successfully")

async def create_messages_collection():
    """
    Creates the messages collection for storing individual messages.
    """
    client = await connect_to_weaviate()
    
    # Check if collection already exists
    if await client.collections.exists("Messages"):
        print("Messages collection already exists")
        return
    
    await client.collections.create(
        name="Messages",
        properties=[
            wc.Property(name="chatId", data_type=wc.DataType.TEXT),
            wc.Property(name="content", data_type=wc.DataType.TEXT),
            wc.Property(name="sender", data_type=wc.DataType.TEXT),
            wc.Property(name="timestamp", data_type=wc.DataType.DATE),
            wc.Property(name="sources", data_type=wc.DataType.OBJECT_ARRAY, nested_properties=[
                wc.Property(name="source_id", data_type=wc.DataType.TEXT),
                wc.Property(name="doc_id", data_type=wc.DataType.NUMBER),
                wc.Property(name="contract_type", data_type=wc.DataType.TEXT),
                wc.Property(name="contract_text", data_type=wc.DataType.TEXT),
                wc.Property(name="author", data_type=wc.DataType.TEXT),
                wc.Property(name="date", data_type=wc.DataType.DATE),
                wc.Property(name="contract_length", data_type=wc.DataType.NUMBER),
            ]),
        ],
        vector_config=wc.Configure.Vectors.text2vec_openai(),
        generative_config=wc.Configure.Generative.openai()
    )
    print("Messages collection created successfully")

async def initialize_collections():
    """
    Initialize required collections.
    Note: Financial_contracts collection should already exist.
    """
    await create_chats_collection()
    await create_messages_collection()
    await create_collection()
    print("Collections initialized successfully")

 