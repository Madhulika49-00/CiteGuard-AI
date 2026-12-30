
import os

from app.loaders.pdf_loader import load_all_pdfs
from app.loaders.text_splitter import split_documents
from app.vectorstore.chroma_manager import get_vector_store

CITEGUARD_DIR = "data/citeguard_documents"


def ingest_citeguard_documents():
    documents = load_all_pdfs(CITEGUARD_DIR)

    if not documents:
        return 0

    chunks = split_documents(documents)

    vector_store = get_vector_store(
        collection_name="citeguard_research"
    )

    vector_store.add_documents(chunks)

    return len(chunks)
 