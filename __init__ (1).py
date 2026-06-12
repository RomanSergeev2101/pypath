from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import subprocess, sys, os, tempfile, json, re
from typing import Optional

router = APIRouter()

BANNED = [
    "import os", "import sys", "import subprocess", "import socket",
    "__import__", "exec(", "eval(", "open(", "file(", "input(",
    "import requests", "import urllib", "import http",
    "os.system", "os.popen", "subprocess.run",
]

class RunRequest(BaseModel):
    code: str
    lesson_id: Optional[str] = None
    user_id: Optional[int] = None

class TestRequest(BaseModel):
    code: str
    lesson_id: str
    test_cases: Optional[list] = None

def is_safe(code: str) -> tuple[bool, str]:
    for banned in BANNED:
        if banned in code:
            return False, f"Запрещено использовать: '{banned}'"
    return True, ""

def run_python(code: str, timeout: int = 5) -> dict:
    safe, reason = is_safe(code)
    if not safe:
        return {"output": "", "error": reason, "success": False}
    
    with tempfile.NamedTemporaryFile(mode='w', suffix='.py', delete=False) as f:
        f.write(code)
        tmp_path = f.name
    
    try:
        result = subprocess.run(
            [sys.executable, tmp_path],
            capture_output=True,
            text=True,
            timeout=timeout,
            env={"PATH": os.environ.get("PATH", "")}
        )
        return {
            "output": result.stdout[:5000],
            "error": result.stderr[:2000] if result.returncode != 0 else "",
            "success": result.returncode == 0
        }
    except subprocess.TimeoutExpired:
        return {"output": "", "error": "⏱ Время выполнения истекло (5 сек). Возможно бесконечный цикл?", "success": False}
    except Exception as e:
        return {"output": "", "error": str(e), "success": False}
    finally:
        os.unlink(tmp_path)

@router.post("/run")
async def run_code(req: RunRequest):
    result = run_python(req.code)
    return result

@router.post("/check")
async def check_code(req: TestRequest):
    from data.lesson_tests import TESTS
    
    tests = TESTS.get(req.lesson_id, [])
    if not tests:
        result = run_python(req.code)
        return {"passed": result["success"], "results": [], "output": result["output"], "error": result["error"]}
    
    results = []
    all_passed = True
    
    for test in tests:
        test_code = req.code + "\n" + test.get("assert_code", "")
        result = run_python(test_code)
        passed = result["success"] and test.get("expected", "") in result["output"]
        if not passed:
            all_passed = False
        results.append({
            "description": test["description"],
            "passed": passed,
            "output": result["output"],
            "error": result["error"]
        })
    
    return {"passed": all_passed, "results": results}
