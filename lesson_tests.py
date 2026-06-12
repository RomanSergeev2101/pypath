from fastapi import APIRouter, Header, HTTPException
from pydantic import BaseModel
from database import get_db
from typing import Optional

router = APIRouter()

class ProgressUpdate(BaseModel):
    user_id: int
    lesson_id: str
    status: str
    xp_earned: Optional[int] = 0

@router.post("/update")
async def update_progress(req: ProgressUpdate):
    db = get_db()
    try:
        db.execute("""
            INSERT INTO lesson_progress (user_id, lesson_id, status)
            VALUES (?, ?, ?)
            ON CONFLICT(user_id, lesson_id) DO UPDATE SET status=excluded.status,
            completed_at = CASE WHEN excluded.status='completed' THEN CURRENT_TIMESTAMP ELSE completed_at END
        """, (req.user_id, req.lesson_id, req.status))
        
        if req.xp_earned > 0:
            db.execute("UPDATE users SET xp = xp + ? WHERE id = ?", (req.xp_earned, req.user_id))
            # Level up every 500 XP
            user = db.execute("SELECT xp FROM users WHERE id=?", (req.user_id,)).fetchone()
            new_level = (user["xp"] // 500) + 1
            db.execute("UPDATE users SET level = ? WHERE id = ?", (new_level, req.user_id))
        
        db.commit()
        user = db.execute("SELECT xp, level, streak FROM users WHERE id=?", (req.user_id,)).fetchone()
        return {"success": True, "xp": user["xp"], "level": user["level"]}
    finally:
        db.close()

@router.get("/user/{user_id}")
async def get_user_progress(user_id: int):
    db = get_db()
    try:
        user = db.execute("SELECT * FROM users WHERE id=?", (user_id,)).fetchone()
        if not user:
            raise HTTPException(status_code=404, detail="User not found")
        
        lessons = db.execute(
            "SELECT lesson_id, status, attempts, completed_at FROM lesson_progress WHERE user_id=?",
            (user_id,)
        ).fetchall()
        
        achievements = db.execute(
            "SELECT achievement_id, earned_at FROM achievements WHERE user_id=?",
            (user_id,)
        ).fetchall()
        
        return {
            "user": dict(user),
            "lessons": [dict(l) for l in lessons],
            "achievements": [dict(a) for a in achievements]
        }
    finally:
        db.close()
