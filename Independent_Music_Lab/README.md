# Independent Music Lab

A private, local-first starter project for an AI music-production studio.

## What is included
- React + TypeScript + Vite frontend
- FastAPI backend starter
- Studio workspaces: Create Music, Sample Lab, Remix Studio, Vocal Studio, Mix & Master, My Library
- Audio file selection and browser playback
- Sample trim controls (UI starter; waveform editing is not yet implemented)
- Backend health and project endpoints
- Clear integration seam for a future ACE-Step cloud GPU worker

## Important status
This is a working starter interface, **not a connected AI music-generation engine**. The generation endpoint currently returns a transparent "not configured" response. No GPU service, paid API, or external account is started by this project.

## Requirements
- Node.js 20+
- Python 3.10+
- Optional: FFmpeg later for audio conversion and processing

## Run the frontend
```bash
cd frontend
npm install
npm run dev
```
Open the local URL printed by Vite.

## Run the backend
In another terminal:
```bash
cd backend
python -m venv .venv
# Windows:
.venv\\Scripts\\activate
# macOS/Linux:
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
Backend health: http://localhost:8000/health

## Connect the frontend to the backend
Create `frontend/.env`:
```env
VITE_API_URL=http://localhost:8000
```

## Next development milestones
1. Add secure private project persistence and file storage.
2. Add waveform rendering and non-destructive sample editing.
3. Choose and verify the current ACE-Step model version, license, weights, and deployment requirements.
4. Deploy inference separately on a cloud GPU only after reviewing cost and obtaining approval.
5. Add real generation, stem separation, mixing, mastering, and export workflows.

Keep source audio and project backups. Only upload or process audio you own or have permission to use.
