from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel, EmailStr
import hashlib, secrets, json
from database import get_db

router = APIRouter()

class RegisterRequest(BaseModel):
    username: str
    email: str
    password: str

class LoginRequest(BaseModel):
    email: str
    password: str

def hash_password(password: str) -> str:
    return hashlib.sha256(password.encode()).hexdigest()

def make_token(user_id: int) -> str:
    return f"{user_id}:{secrets.token_hex(32)}"

# Simple in-memory token store (use Redis in production)
_tokens: dict[str, int] = {}

def get_current_user(token: str = None):
    if not token or token not in _tokens:
        raise HTTPException(status_code=401, detail="Not authenticated")
    return _tokens[token]

@router.post("/register")
async def register(req: RegisterRequest):
    db = get_db()
    try:
        db.execute(
            "INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)",
            (req.username, req.email, hash_password(req.password))
        )
        db.commit()
        user = db.execute("SELECT * FROM users WHERE email=?", (req.email,)).fetchone()
        token = make_token(user["id"])
        _tokens[token] = user["id"]
        return {"token": token, "user": {"id": user["id"], "username": user["username"], "xp": 0, "level": 1}}
    except Exception as e:
        raise HTTPException(status_code=400, detail="User already exists")
    finally:
        db.close()

@router.post("/login")
async def login(req: LoginRequest):
    db = get_db()
    user = db.execute(
        "SELECT * FROM users WHERE email=? AND password_hash=?",
        (req.email, hash_password(req.password))
    ).fetchone()
    db.close()
    if not user:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    token = make_token(user["id"])
    _tokens[token] = user["id"]
    return {
        "token": token,
        "user": {
            "id": user["id"], "username": user["username"],
            "xp": user["xp"], "level": user["level"],
            "streak": user["streak"]
        }
    }

@router.get("/me")
async def me(authorization: str = None):
    # Accept from query param for simplicity
    pass
