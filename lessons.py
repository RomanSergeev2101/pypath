from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import code_runner, lessons, progress, ai_mentor, auth
from database import init_db

app = FastAPI(title="PyPath API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup():
    init_db()

app.include_router(auth.router, prefix="/api/auth", tags=["auth"])
app.include_router(lessons.router, prefix="/api/lessons", tags=["lessons"])
app.include_router(code_runner.router, prefix="/api/code", tags=["code"])
app.include_router(progress.router, prefix="/api/progress", tags=["progress"])
app.include_router(ai_mentor.router, prefix="/api/mentor", tags=["mentor"])

@app.get("/")
async def root():
    return {"status": "PyPath API running"}
