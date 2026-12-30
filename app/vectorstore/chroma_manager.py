
from langchain_chroma import Chroma
from app.config import CHROMA_DIR
from app.embeddings.embedding_manager import get_embedding_model

COLLECTION_NAME = "college_knowledge"


def get_vector_store(collection_name=COLLECTION_NAME):
    embeddings = get_embedding_model()

    return Chroma(
        collection_name=collection_name,
        embedding_function=embeddings,
        persist_directory=CHROMA_DIR
    )


def add_documents(documents):
    vector_store = get_vector_store()
    if documents:
        vector_store.add_documents(documents)
    return vector_store


def get_document_count():
    vector_store = get_vector_store()
    return vector_store._collection.count()


def clear_vector_store():
    from app.config import CHROMA_DIR
    import chromadb

    client = chromadb.PersistentClient(path=CHROMA_DIR)

    try:
        client.delete_collection("citeguard_research")
    except Exception:
        pass

    return True