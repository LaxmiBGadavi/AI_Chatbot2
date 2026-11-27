
from app.rag.retrieval import retrieve_relevant_chunks
from app.services.llm_service import generate_answer


OUT_OF_DOMAIN = (
    "I'm ConEco's AI assistant, designed to help with "
    "construction materials, orders, vendors and marketplace "
    "services. How can I help you with ConEco?"
)


def chat_with_coneco(question: str):

    question = question.strip()

    if not question:
        return "Please enter a question."

    try:
        # Step 1: Retrieve relevant ConEco information
        retrieved_chunks = retrieve_relevant_chunks(
            question,
            top_k=5
        )

        # Step 2: Check retrieval result
        if not retrieved_chunks:
            return OUT_OF_DOMAIN

        # Step 3: Combine retrieved information
        context = "\n\n".join(retrieved_chunks)

        # Step 4: Generate answer using Ollama
        answer = generate_answer(question, context)

        # Step 5: Return answer
        if not answer or not answer.strip():
            return "Sorry, I couldn't generate an answer. Please try again."

        return answer

    except Exception as e:
        print("Chatbot Error:", str(e))
        return "Sorry, something went wrong. Please try again."


if __name__ == "__main__":

    print("Welcome to ConEco AI Chatbot!")
    print("Type 'exit' to stop.\n")

    while True:

        question = input("You: ").strip()

        if question.lower() == "exit":
            print("Chatbot: Thank you for using ConEco!")
            break

        if not question:
            continue

        response = chat_with_coneco(question)

        print("\nConEco Chatbot:", response)
        print("\n" + "-" * 60 + "\n")
