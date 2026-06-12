from fastapi import APIRouter
from data.lessons_data import MODULES

router = APIRouter()

@router.get("/modules")
async def get_modules():
    return MODULES

@router.get("/module/{module_id}")
async def get_module(module_id: str):
    for m in MODULES:
        if m["id"] == module_id:
            return m
    return {"error": "Not found"}

@router.get("/{lesson_id}")
async def get_lesson(lesson_id: str):
    for module in MODULES:
        for lesson in module["lessons"]:
            if lesson["id"] == lesson_id:
                return lesson
    return {"error": "Not found"}
