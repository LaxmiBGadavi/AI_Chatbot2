
from fastapi import APIRouter
from pydantic import BaseModel

from app.services.chat_service import chat_with_coneco

router = APIRouter()


class ChatRequest(BaseModel):
    message: str


@router.post("/chat")
def chat(request: ChatRequest):

    answer = chat_with_coneco(request.message)

    return {
        "answer": answer
    }
