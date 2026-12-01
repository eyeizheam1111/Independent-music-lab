from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pathlib import Path
from uuid import uuid4
import shutil

app = FastAPI(title="Independent Music Lab API", version="0.1.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DATA_DIR = Path("private_uploads")
DATA_DIR.mkdir(exist_ok=True)

@app.get("/health")
def health():
    return {"status": "ok", "product": "Independent Music Lab", "generation_engine": "not_configured"}

@app.get("/api/projects")
def list_projects():
    # Starter endpoint only. Replace with authenticated persistent storage before multi-device use.
    return {"projects": [], "storage": "starter_placeholder"}

@app.post("/api/audio/upload")
async def upload_audio(file: UploadFile = File(...)):
    allowed = {".wav", ".mp3", ".m4a", ".ogg", ".flac", ".aac"}
    suffix = Path(file.filename or "").suffix.lower()
    if suffix not in allowed:
        raise HTTPException(status_code=400, detail="Unsupported audio format")
    safe_name = f"{uuid4().hex}{suffix}"
    destination = DATA_DIR / safe_name
    with destination.open("wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    return {"id": safe_name, "original_name": file.filename, "status": "uploaded_to_local_starter_storage"}

@app.post("/api/generate")
def generate_song(payload: dict):
    # Deliberately transparent: no model is connected in this starter.
    return {
        "status": "not_configured",
        "message": "No AI generation model is connected. Configure a verified model worker before enabling generation.",
        "received_fields": sorted(payload.keys())
    }
