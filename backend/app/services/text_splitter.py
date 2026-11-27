
from langchain_text_splitters import RecursiveCharacterTextSplitter

from app.services.document_loader import load_pdf


def split_text_into_chunks(text: str):

    text_splitter = RecursiveCharacterTextSplitter(
        chunk_size=500,
        chunk_overlap=100,
        length_function=len,
        separators=["\n\n", "\n", ". ", " ", ""]
    )

    chunks = text_splitter.split_text(text)

    return chunks


if __name__ == "__main__":

    from pathlib import Path

    pdf_path = (
        Path(__file__).resolve().parents[2]
        / "data"
        / "coneco_knowledge.pdf"
    )

    # Step 1: Extract PDF text
    extracted_text = load_pdf(str(pdf_path))

    # Step 2: Split text into chunks
    chunks = split_text_into_chunks(extracted_text)

    print("Text chunking completed!")
    print("Total chunks:", len(chunks))

    for index, chunk in enumerate(chunks, start=1):
        print(f"\n----- Chunk {index} -----")
        print(chunk)
