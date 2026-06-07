"""
Tier 1 concept lookup and Tier 2 model generation dispatch.
Loads concepts.json as the source of truth for preloaded models.
"""

import json
from pathlib import Path
from typing import Optional

_CONCEPTS_FILE = Path(__file__).parent.parent / "data" / "concepts.json"
_concepts: list[dict] = []


def _load_concepts() -> list[dict]:
    global _concepts
    if not _concepts:
        with open(_CONCEPTS_FILE, "r", encoding="utf-8") as f:
            _concepts = json.load(f)
    return _concepts


def get_all_concepts() -> list[dict]:
    """Return all 14 Tier 1 concepts."""
    return _load_concepts()


def find_concept_by_id(concept_id: str) -> Optional[dict]:
    """Exact ID lookup in the Tier 1 registry."""
    for c in _load_concepts():
        if c["concept_id"] == concept_id:
            return c
    return None


def find_concept_by_name(normalized_name: str) -> Optional[dict]:
    """
    Fuzzy match against concept names and aliases.
    Returns the best match or None if nothing is close enough.
    """
    query = normalized_name.lower().strip()
    for c in _load_concepts():
        if c["concept_name"].lower() == query:
            return c
        if c["concept_id"] == query:
            return c
        aliases = c.get("aliases", [])
        for alias in aliases:
            if alias.lower() == query:
                return c
    return None


def search_concepts(query: str) -> list[dict]:
    """
    Simple substring search across concept names, categories, and aliases.
    Returns matches with a basic relevance score.
    """
    q = query.lower().strip()
    if not q:
        return []

    results = []
    for c in _load_concepts():
        score = 0.0
        name = c["concept_name"].lower()
        if name == q:
            score = 1.0
        elif q in name:
            score = 0.8
        elif any(q in alias.lower() for alias in c.get("aliases", [])):
            score = 0.6
        elif q in c.get("category", "").lower():
            score = 0.4

        if score > 0:
            results.append({
                "concept_id": c["concept_id"],
                "concept_name": c["concept_name"],
                "category": c["category"],
                "match_score": score,
            })

    results.sort(key=lambda x: x["match_score"], reverse=True)
    return results
