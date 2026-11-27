
from pathlib import Path
import time
import chromadb

from app.services.embeddings_services import model


# Locate ChromaDB database
BASE_DIR = Path(__file__).resolve().parents[2]
DB_PATH = BASE_DIR / "chroma_db"

client = chromadb.PersistentClient(
    path=str(DB_PATH)
)

collection = client.get_collection(
    name="coneco_knowledge"
)


def retrieve_relevant_chunks(question: str, top_k: int = 3):

    start_time = time.perf_counter()

    # Generate question embedding
    embedding_start = time.perf_counter()

    question_embedding = model.encode(
        question,
        convert_to_numpy=True,
        normalize_embeddings=True
    )

    embedding_time = time.perf_counter() - embedding_start

    # Retrieve relevant chunks
    search_start = time.perf_counter()

    total_chunks = collection.count()

    if total_chunks == 0:
        return []

    results = collection.query(
        query_embeddings=[question_embedding.tolist()],
        n_results=min(top_k, total_chunks),
        include=["documents", "distances"]
    )

    search_time = time.perf_counter() - search_start

    retrieved_chunks = results["documents"][0]
    distances = results["distances"][0]

    total_time = time.perf_counter() - start_time

    print("\n========== RAG PERFORMANCE ==========")
    print(f"Embedding Time: {embedding_time:.3f} sec")
    print(f"Search Time: {search_time:.3f} sec")
    print(f"Total Retrieval Time: {total_time:.3f} sec")
    print(f"Retrieved Chunks: {len(retrieved_chunks)}")
    print("=====================================\n")

    # Display relevance scores for debugging
    for index, (chunk, distance) in enumerate(
        zip(retrieved_chunks, distances), start=1
    ):
        print(f"Chunk {index} | Distance: {distance:.4f}")

    return retrieved_chunks


if __name__ == "__main__":

    question = "How can I register as a vendor on ConEco?"

    chunks = retrieve_relevant_chunks(question)

    print("\nRetrieved Information:")

    for index, chunk in enumerate(chunks, start=1):
        print(f"\nChunk {index}:")
        print(chunk)
