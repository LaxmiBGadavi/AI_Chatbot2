
from sentence_transformers import SentenceTransformer

from app.services.document_loader import load_pdf
from app.services.text_splitter import split_text_into_chunks


# Load the local embedding model
model = SentenceTransformer(
    "sentence-transformers/all-MiniLM-L6-v2"
)


def generate_embeddings(chunks):

    embeddings = model.encode(
        chunks,
        convert_to_numpy=True,
        show_progress_bar=True
    )

    return embeddings


if __name__ == "__main__":

    from pathlib import Path

    pdf_path = (
        Path(__file__).resolve().parents[2]
        / "data"
        / "coneco_knowledge.pdf"
    )

    # 1. Extract PDF text
    extracted_text = load_pdf(str(pdf_path))

    # 2. Split text into chunks
    chunks = split_text_into_chunks(extracted_text)

    # 3. Generate embeddings
    embeddings = generate_embeddings(chunks)

    print("\nEmbedding generation completed!")

    print("Total chunks:", len(chunks))
    print("Embedding shape:", embeddings.shape)

    print("\nFirst chunk:")
    print(chunks[0])

    print("\nFirst embedding:")
    print(embeddings[0])

    print("\nVector dimensions:", len(embeddings[0]))
