"""Routes for /api/scan/analyze and /api/scan/status/{job_id}."""

from fastapi import APIRouter, UploadFile, File, Form
from typing import Optional

from app.services.gemini import normalize_concept, generate_summary
from app.services.ocr import extract_text_from_image
from app.services.model_mapper import find_concept_by_id
from app.services.db import create_generation_job, get_generation_status

router = APIRouter(prefix="/api/scan", tags=["scan"])


@router.post("/analyze")
async def analyze(
    input_type: str = Form(...),
    text_input: Optional[str] = Form(None),
    image_file: Optional[UploadFile] = File(None),
):
    """
    Main entry point: accepts text, OCR image, or photo.
    Normalizes via Gemini, looks up Tier 1, falls back to Tier 2.
    """
    # Determine the raw input text
    if input_type == "text" and text_input:
        raw_text = text_input
    elif input_type in ("ocr", "image") and image_file:
        image_bytes = await image_file.read()
        raw_text = await extract_text_from_image(image_bytes)
    else:
        return {
            "success": False,
            "error": "Missing input: provide text_input or image_file",
        }

    # Normalize concept via Gemini
    normalized = await normalize_concept(raw_text)
    concept_id = normalized["concept_id"]

    # Try Tier 1 lookup
    concept = find_concept_by_id(concept_id)

    if concept:
        # Tier 1 — preloaded model, instant response
        return {
            "success": True,
            "data": {
                "concept_id": concept["concept_id"],
                "concept_name": concept["concept_name"],
                "user_input_normalized": raw_text,
                "summary": concept["summary"],
                "key_facts": concept["key_facts"],
                "model_tier": 1,
                "model_url": concept["model_url"],
                "generation_job_id": None,
            },
        }
    else:
        # Tier 2 — generate summary/facts via Gemini and create generation job
        gen_data = await generate_summary(normalized["concept_name"])
        job_id = create_generation_job(concept_id, normalized["concept_name"])
        
        return {
            "success": True,
            "data": {
                "concept_id": concept_id,
                "concept_name": normalized["concept_name"],
                "user_input_normalized": raw_text,
                "summary": gen_data["summary"],
                "key_facts": gen_data["key_facts"],
                "model_tier": 2,
                "model_url": None,
                "generation_job_id": job_id,
            },
        }


@router.get("/status/{job_id}")
async def generation_status(job_id: str):
    """Poll for Tier 2 model generation progress from the database."""
    status_data = get_generation_status(job_id)
    if not status_data:
        return {
            "success": False,
            "error": f"Job ID {job_id} not found"
        }
        
    return {
        "success": True,
        "data": status_data
    }
