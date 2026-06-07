"""
Firestore database connection and operations.
Provides in-memory mock fallback if Firebase credentials are not available.
"""

import os
import time
from datetime import datetime, timezone
from typing import Optional, Dict, Any
import firebase_admin
from firebase_admin import credentials, firestore

db = None
is_mock = True

try:
    # Check if credentials exist
    cred_path = os.getenv("GOOGLE_APPLICATION_CREDENTIALS")
    if cred_path and os.path.exists(cred_path):
        cred = credentials.Certificate(cred_path)
        firebase_admin.initialize_app(cred)
        db = firestore.client()
        is_mock = False
        print("[DB] Firestore initialized via GOOGLE_APPLICATION_CREDENTIALS.")
    else:
        # Try default credentials
        firebase_admin.initialize_app()
        db = firestore.client()
        is_mock = False
        print("[DB] Firestore initialized via Application Default Credentials.")
except Exception as e:
    print(f"[DB] Firebase initialization failed. Falling back to local mock DB. Reason: {e}")
    db = None
    is_mock = True


# --- In-Memory Mock DB ---
# job_id -> { "concept_id": str, "concept_name": str, "created_at": float }
_mock_jobs: Dict[str, Dict[str, Any]] = {}


def create_generation_job(concept_id: str, concept_name: str) -> str:
    """Create a new Tier 2 generation job and return the job ID."""
    job_id = f"job-{concept_id}-{int(time.time())}"
    now_ts = time.time()

    if not is_mock and db:
        try:
            db.collection("jobs").document(job_id).set({
                "job_id": job_id,
                "concept_id": concept_id,
                "concept_name": concept_name,
                "created_at": now_ts,
            })
            return job_id
        except Exception as e:
            print(f"[DB] Error writing to Firestore: {e}. Falling back to memory.")

    # Memory fallback
    _mock_jobs[job_id] = {
        "concept_id": concept_id,
        "concept_name": concept_name,
        "created_at": now_ts
    }
    return job_id


def get_generation_status(job_id: str) -> Optional[Dict[str, Any]]:
    """
    Get current progress of the generation job.
    Calculates progress dynamically based on time elapsed since creation (approx. 20s total duration).
    """
    job_data = None

    if not is_mock and db:
        try:
            doc_ref = db.collection("jobs").document(job_id)
            doc = doc_ref.get()
            if doc.exists:
                job_data = doc.to_dict()
        except Exception as e:
            print(f"[DB] Error reading from Firestore: {e}. Falling back to memory.")

    if not job_data:
        job_data = _mock_jobs.get(job_id)

    if not job_data:
        return None

    created_at = job_data.get("created_at", time.time())
    elapsed = time.time() - created_at

    # Target duration: 25 seconds for mock completion
    target_duration = 25.0

    if elapsed >= target_duration:
        status = "complete"
        progress = 100
        # A generated mock model URL
        model_url = f"https://storage.lumio.dev/models/{job_data.get('concept_id')}.glb"
    else:
        status = "generating"
        progress = int(10 + (elapsed / target_duration) * 85)
        if progress > 95:
            progress = 95
        model_url = None

    return {
        "job_id": job_id,
        "status": status,
        "model_url": model_url,
        "progress_percent": progress
    }
