from config.database import connect_to_weaviate
from models.schemas import SearchResult
from typing import List

async def search_collection(query: str, limit: int = 10) -> List[SearchResult]:
    """
    Search across collection
    """
    client = await connect_to_weaviate()
    all_results = []
    
    if client.collections.exists("Financial_contracts"):
        collection = client.collections.get("Financial_contracts")
        try:
            response = await collection.query.near_text(
                query=query, 
                limit=limit,
            )
            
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
        except Exception as e:
            print(f"Error searching financial contracts: {e}")
    
    return all_results

async def return_all_data(page_size: int, page_number: int):
    client = await connect_to_weaviate()
    all_data = []

    collection = client.collections.get("Financial_contracts")

    try:
        response = await collection.query.fetch_objects(
            limit=page_size,
            offset=page_size * (page_number - 1)
        )
        
        for obj in response.objects:
            all_data.append(SearchResult(
                            id=str(obj.uuid),
                            doc_id=obj.properties["doc_id"],
                            contract_type=obj.properties["contract_type"],
                            contract_text=obj.properties["contract_text"],
                            author=obj.properties["author"],
                            date=obj.properties["date"],
                            contract_length=obj.properties["contract_length"]
                        ))
    except Exception as e:
        print(f"Error fetching all data: {e}")
        return []
    return all_data


async def get_object(id: str, collection_name: str = "Financial_contracts"):
    client = await connect_to_weaviate()
    collection = client.collections.get(collection_name)
    try:
        response = await collection.query.fetch_object_by_id(
            uuid=id
        )
        
        # Convert to dictionary format to ensure proper serialization
        return {
            "id": str(response.uuid),
            "doc_id": response.properties["doc_id"],
            "contract_type": response.properties["contract_type"],
            "contract_text": response.properties["contract_text"],
            "author": response.properties["author"],
            "date": response.properties["date"],
            "contract_length": response.properties["contract_length"]
        }
    except Exception as e:
        print(f"Error fetching object: {e}")
        return None