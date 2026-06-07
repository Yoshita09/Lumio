"""Routes for /api/concepts and /api/concepts/search."""

from fastapi import APIRouter

from app.services.model_mapper import get_all_concepts, search_concepts
from app.models.schemas import ConceptSearchRequest

router = APIRouter(prefix="/api/concepts", tags=["concepts"])


@router.get("")
async def list_concepts():
    """Return all Tier 1 concepts for the home screen browser."""
    concepts = get_all_concepts()
    return {
        "success": True,
        "data": {
            "concepts": [
                {
                    "concept_id": c["concept_id"],
                    "concept_name": c["concept_name"],
                    "category": c["category"],
                    "icon_url": c["icon_url"],
                }
                for c in concepts
            ]
        },
    }


@router.post("/search")
async def search(body: ConceptSearchRequest):
    """Fuzzy search across concept names for the search bar."""
    results = search_concepts(body.query)
    return {
        "success": True,
        "data": {"results": results},
    }
