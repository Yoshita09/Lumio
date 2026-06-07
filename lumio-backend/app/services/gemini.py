"""
Gemini API integration for concept normalization, summary, and metadata generation.
"""

import os
import json
import google.generativeai as genai
from typing import Dict, Any

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "")


async def normalize_concept(user_input: str) -> Dict[str, Any]:
    """
    Use Gemini to normalize raw user text to a concept ID.
    If it is close to a preloaded concept, returns the preloaded concept ID.
    Otherwise, returns a normalized custom concept for Tier 2 generation.
    """
    from app.services.model_mapper import get_all_concepts

    preloaded = get_all_concepts()
    preloaded_info = [
        {"concept_id": c["concept_id"], "concept_name": c["concept_name"], "aliases": c.get("aliases", [])}
        for c in preloaded
    ]

    # Quick exact local lookup first to avoid network latency
    query_clean = user_input.lower().strip()
    for c in preloaded:
        if c["concept_name"].lower() == query_clean or c["concept_id"] == query_clean:
            return {
                "concept_id": c["concept_id"],
                "concept_name": c["concept_name"],
                "confidence": 1.0,
            }
        for alias in c.get("aliases", []):
            if alias.lower() == query_clean:
                return {
                    "concept_id": c["concept_id"],
                    "concept_name": c["concept_name"],
                    "confidence": 0.98,
                }

    if not GEMINI_API_KEY:
        print("[Gemini] API Key not set. Falling back to local slug generation.")
        return {
            "concept_id": user_input.lower().replace(" ", "-"),
            "concept_name": user_input.title(),
            "confidence": 0.5,
        }

    try:
        genai.configure(api_key=GEMINI_API_KEY)
        model = genai.GenerativeModel("gemini-1.5-flash")

        prompt = (
            f"Analyze the user input: '{user_input}'.\n"
            f"Here is a registry of preloaded concepts:\n"
            f"{json.dumps(preloaded_info, indent=2)}\n\n"
            "If the user input is a synonym, description, or refers to one of these preloaded concepts, "
            "return a JSON object with that exact concept_id and concept_name.\n"
            "If the user input is a new scientific concept NOT in the registry, normalize it: "
            "provide a title-cased concept_name and a URL-safe lowercase slug concept_id.\n"
            "Respond ONLY with a valid JSON object of this structure:\n"
            "{\n"
            "  \"concept_id\": \"string\",\n"
            "  \"concept_name\": \"string\",\n"
            "  \"confidence\": float\n"
            "}\n"
            "Do not include any markdown block formatting or backticks."
        )

        response = model.generate_content(
            prompt,
            generation_config={"response_mime_type": "application/json"}
        )
        data = json.loads(response.text.strip())
        print(f"[Gemini] Normalized '{user_input}' to {data}")
        return data
    except Exception as e:
        print(f"[Gemini] Error during normalization: {e}. Falling back to default slug.")
        return {
            "concept_id": user_input.lower().replace(" ", "-"),
            "concept_name": user_input.title(),
            "confidence": 0.4,
        }


async def generate_summary(concept_name: str) -> Dict[str, Any]:
    """
    Generate an AI summary and 4 key facts for a concept.
    """
    if not GEMINI_API_KEY:
        print("[Gemini] API Key not set. Returning fallback summary.")
        return {
            "summary": f"{concept_name} is an important scientific concept. This overview covers its main features and educational context.",
            "key_facts": [
                f"{concept_name} is studied across many scientific disciplines.",
                "It has wide-reaching applications in modern technology.",
                "Researchers study its unique structures and behaviors.",
                "Understanding this concept helps grasp fundamental scientific laws."
            ]
        }

    try:
        genai.configure(api_key=GEMINI_API_KEY)
        model = genai.GenerativeModel("gemini-1.5-flash")

        prompt = (
            f"Provide an educational summary and key facts for the scientific concept: '{concept_name}'.\n"
            "Respond ONLY with a JSON object of this structure:\n"
            "{\n"
            "  \"summary\": \"A concise 2-3 sentence overview explaining what the concept is and why it's important.\",\n"
            "  \"key_facts\": [\n"
            "    \"Fact 1 (short, 1 sentence)\",\n"
            "    \"Fact 2 (short, 1 sentence)\",\n"
            "    \"Fact 3 (short, 1 sentence)\",\n"
            "    \"Fact 4 (short, 1 sentence)\"\n"
            "  ]\n"
            "}\n"
            "Do not include any markdown block formatting or backticks."
        )

        response = model.generate_content(
            prompt,
            generation_config={"response_mime_type": "application/json"}
        )
        data = json.loads(response.text.strip())
        print(f"[Gemini] Generated summary/facts for '{concept_name}'")
        return data
    except Exception as e:
        print(f"[Gemini] Error generating summary: {e}. Returning fallback.")
        return {
            "summary": f"{concept_name} is a scientific topic that helps explain physical, biological, or chemical processes.",
            "key_facts": [
                f"{concept_name} is a core subject of study.",
                "It explains vital behaviors observed in nature.",
                "It connects to other foundational concepts.",
                "Modern research continues to expand our understanding of it."
            ]
        }
