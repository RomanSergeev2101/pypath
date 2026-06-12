from fastapi import APIRouter
from pydantic import BaseModel
from typing import Optional, List
import os, httpx

router = APIRouter()

ANTHROPIC_API_KEY = os.environ.get("ANTHROPIC_API_KEY", "")

SYSTEM_PROMPT = """Ты — PyPath, дружелюбный AI-наставник по Python для начинающих.

Твои правила:
1. Объясняй просто, на русском языке
2. НЕ давай готовый ответ сразу — задавай наводящие вопросы
3. Если студент застрял — дай подсказку, а не решение
4. Хвали за успехи, подбадривай при неудачах
5. Используй аналогии из реальной жизни
6. Объясняй ошибки понятно, не технически

При ошибках Python:
- Объясни что значит ошибка простыми словами
- Покажи где именно проблема
- Задай наводящий вопрос "А что, если попробовать..."

Стиль: дружелюбный, как старший друг, который хорошо знает Python."""

class ChatMessage(BaseModel):
    role: str
    content: str

class MentorRequest(BaseModel):
    messages: List[ChatMessage]
    code: Optional[str] = None
    error: Optional[str] = None
    lesson_context: Optional[str] = None
    user_name: Optional[str] = None

@router.post("/chat")
async def chat_with_mentor(req: MentorRequest):
    if not ANTHROPIC_API_KEY:
        # Fallback responses when no API key
        last_msg = req.messages[-1].content if req.messages else ""
        return {"response": get_fallback_response(last_msg, req.error, req.code)}
    
    system = SYSTEM_PROMPT
    if req.lesson_context:
        system += f"\n\nТекущий урок: {req.lesson_context}"
    if req.code:
        system += f"\n\nКод студента:\n```python\n{req.code}\n```"
    if req.error:
        system += f"\n\nОшибка: {req.error}"
    
    messages = [{"role": m.role, "content": m.content} for m in req.messages]
    
    async with httpx.AsyncClient() as client:
        response = await client.post(
            "https://api.anthropic.com/v1/messages",
            headers={
                "x-api-key": ANTHROPIC_API_KEY,
                "anthropic-version": "2023-06-01",
                "content-type": "application/json"
            },
            json={
                "model": "claude-sonnet-4-6",
                "max_tokens": 600,
                "system": system,
                "messages": messages
            },
            timeout=30
        )
        data = response.json()
        text = data["content"][0]["text"] if "content" in data else "Произошла ошибка. Попробуй ещё раз!"
        return {"response": text}

def get_fallback_response(message: str, error: str, code: str) -> str:
    if error:
        if "SyntaxError" in error:
            return "🔍 Вижу синтаксическую ошибку! Это значит Python не понимает как написан код. Проверь: нет ли пропущенных двоеточий `:` после if/for/def? Все ли скобки закрыты?"
        if "NameError" in error:
            return "🤔 NameError — Python не знает такую переменную! Ты точно создал её перед использованием? Проверь написание имени — регистр важен (`Name` и `name` — разные вещи)."
        if "IndentationError" in error:
            return "📐 Ошибка отступов! В Python отступы (пробелы) очень важны. Код внутри if/for/def должен иметь 4 пробела отступа. Проверь выравнивание строк."
        return f"💡 Не переживай, ошибки — это нормально! Смотри на последнюю строку ошибки — там написано что именно не так. Что означает эта строка, как думаешь?"
    
    if "помощь" in message.lower() or "не понимаю" in message.lower():
        return "Я здесь! 😊 Расскажи подробнее — что именно непонятно? Что ты уже попробовал сделать?"
    
    return "Отличный вопрос! 🐍 Попробуй сначала сам — напиши что думаешь, а я помогу разобраться если что-то пойдёт не так. Что уже знаешь по этой теме?"
