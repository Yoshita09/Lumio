"""
LumioAR FastAPI Application
AI-powered educational AR companion backend.
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime, timezone

from app.routes import concepts, scan, ar

app = FastAPI(
    title="LumioAR API",
    description="Backend for the LumioAR educational AR application",
    version="1.0.0",
)

# CORS — allow React Native dev server and any origin for mobile
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routers
app.include_router(concepts.router)
app.include_router(scan.router)
app.include_router(ar.router)


@app.get("/api/health")
async def health():
    """Health check endpoint — no auth required."""
    return {
        "success": True,
        "data": {
            "status": "ok",
            "timestamp": datetime.now(timezone.utc).isoformat(),
        },
    }
