
import chromadb
from pathlib import Path

from app.services.document_loader import load_pdf
from app.services.text_splitter import split_text_into_chunks
from app.services.embeddings_services import generate_embeddings


# Project directories
BASE_DIR = Path(__file__).resolve().parents[2]

DB_PATH = BASE_DIR / "chroma_db"

PDF_PATH = BASE_DIR / "data" / "coneco_knowledge.pdf"


# Initialize persistent ChromaDB client
client = chromadb.PersistentClient(
    path=str(DB_PATH)
)

# Create or access collection
collection = client.get_or_create_collection(
    name="coneco_knowledge"
)


def store_embeddings(chunks, embeddings):

    ids = [
        f"coneco_chunk_{i}"
        for i in range(len(chunks))
    ]

    collection.upsert(
        ids=ids,
        documents=chunks,
        embeddings=embeddings.tolist(),
        metadatas=[
            {"source": "coneco_knowledge.pdf"}
            for _ in chunks
        ]
    )

    print("Embeddings stored successfully!")


if __name__ == "__main__":

    # 1. Extract PDF text
    text = load_pdf(str(PDF_PATH))

    # 2. Split text
    chunks = split_text_into_chunks(text)

    # 3. Generate embeddings
    embeddings = generate_embeddings(chunks)

    # 4. Store in ChromaDB
    store_embeddings(chunks, embeddings)

    print("Total chunks stored:", len(chunks))

    print("Database record count:", collection.count())
