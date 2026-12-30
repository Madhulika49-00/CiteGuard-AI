
import os
from langchain_community.document_loaders import PyPDFLoader
from app.config import DOCUMENTS_DIR


def load_pdf(file_path: str):
    if not os.path.exists(file_path):
        raise FileNotFoundError(f"PDF file not found: {file_path}")

    if not file_path.lower().endswith(".pdf"):
        raise ValueError("Only PDF files are supported.")

    loader = PyPDFLoader(file_path)
    return loader.load()


def load_all_pdfs(directory: str = DOCUMENTS_DIR):
    os.makedirs(directory, exist_ok=True)

    all_documents = []

    for filename in os.listdir(directory):
        if filename.lower().endswith(".pdf"):
            file_path = os.path.join(directory, filename)
            all_documents.extend(load_pdf(file_path))

    return all_documents
