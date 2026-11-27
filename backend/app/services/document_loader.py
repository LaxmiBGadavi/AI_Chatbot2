
from pathlib import Path
from pypdf import PdfReader


def load_pdf(file_path: str) -> str:
    """
    Extract text from a PDF document.
    """

    pdf_path = Path(file_path)

    if not pdf_path.exists():
        raise FileNotFoundError(
            f"PDF file not found: {pdf_path}"
        )

    reader = PdfReader(str(pdf_path))

    extracted_text = []

    for page_number, page in enumerate(reader.pages, start=1):
        page_text = page.extract_text() or ""

        if page_text.strip():
            extracted_text.append(
                f"\n--- Page {page_number} ---\n{page_text}"
            )

    return "\n".join(extracted_text)


if __name__ == "__main__":
    pdf_path = Path(__file__).resolve().parents[2] / "data" / "coneco_knowledge.pdf"

    text = load_pdf(str(pdf_path))

    print("PDF successfully loaded!")
    print("Extracted characters:", len(text))
    print("\nExtracted content:\n")
    print(text)
