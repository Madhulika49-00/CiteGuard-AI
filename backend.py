
from app.rag.citation_verifier import verify_citation
from pydantic import BaseModel
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import os
import shutil

from app.rag.citeguard_ingest import ingest_citeguard_documents

app = FastAPI(title="CiteGuard AI API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = "data/citeguard_documents"
os.makedirs(UPLOAD_DIR, exist_ok=True)


@app.get("/api/health")
def health_check():
    return {"status": "CiteGuard backend is running"}


@app.post("/api/upload")
async def upload_pdf(file: UploadFile = File(...)):
    if not file.filename.lower().endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are allowed.")

    file_path = os.path.join(UPLOAD_DIR, file.filename)

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    return {
        "message": "PDF uploaded successfully",
        "filename": file.filename
    }


@app.post("/api/ingest")
def ingest_pdfs():
    try:
        chunks = ingest_citeguard_documents()
        return {
            "message": "Documents processed successfully",
            "chunks": chunks
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
class CitationRequest(BaseModel):
    citing_statement: str


@app.post("/api/verify")
def verify(request: CitationRequest):
    try:
        result = verify_citation(request.citing_statement)
        return {"verification_result": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
@app.post("/api/clear")
def clear_documents():
    from app.vectorstore.chroma_manager import clear_vector_store

    clear_vector_store()

    return {"message": "CiteGuard database cleared successfully"}