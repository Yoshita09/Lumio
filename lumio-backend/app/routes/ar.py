"""Routes for /api/ar/launch."""

from fastapi import APIRouter

from app.models.schemas import ARLaunchRequest
from app.services.model_mapper import find_concept_by_id
from app.services.tts import generate_voice_script
from app.services.gemini import normalize_concept

router = APIRouter(prefix="/api/ar", tags=["ar"])


@router.post("/launch")
async def launch_ar(body: ARLaunchRequest):
    """
    Return the Unity-readable model payload for a concept.
    Frontend calls this before opening the AR screen.
    Supports both preloaded (Tier 1) and dynamic (Tier 2) concepts.
    """
    concept = find_concept_by_id(body.concept_id)

    if concept:
        return {
            "success": True,
            "data": {
                "concept_id": concept["concept_id"],
                "model_url": concept["model_url"],
                "hotspots": concept.get("hotspots", []),
                "voice_script": concept.get("voice_script", ""),
            },
        }

    # Tier 2 — dynamic generation payload
    try:
        normalized = await normalize_concept(body.concept_id)
        concept_name = normalized["concept_name"]
    except Exception:
        concept_name = body.concept_id.replace("-", " ").title()

    voice_script = await generate_voice_script(concept_name)
    hotspots = [
        {
            "label": f"{concept_name} Core",
            "description": f"The primary structure and central focus of the {concept_name} model.",
            "position": {"x": 0.0, "y": 0.0, "z": 0.0}
        }
    ]

    return {
        "success": True,
        "data": {
            "concept_id": body.concept_id,
            "model_url": f"https://storage.lumio.dev/models/{body.concept_id}.glb",
            "hotspots": hotspots,
            "voice_script": voice_script,
        },
    }
