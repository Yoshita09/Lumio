"""
OCR Service.
Extracts scientific concepts and text from images using Gemini Vision.
"""

import os
import google.generativeai as genai
from typing import Optional

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "")


async def extract_text_from_image(image_bytes: bytes) -> str:
    """
    Use Gemini Vision API to extract text or identify the central scientific concept in an image.
    Falls back to a default mock ("Human Heart") if the API key is not set or fails.
    """
    if not GEMINI_API_KEY:
        print("[OCR] GEMINI_API_KEY not set. Returning mock concept: 'Human Heart'")
        return "Human Heart"

    try:
        genai.configure(api_key=GEMINI_API_KEY)
        model = genai.GenerativeModel("gemini-1.5-flash")
        
        prompt = (
            "Identify the scientific concept, diagram, or text shown in this image. "
            "Return ONLY the canonical name of the concept (e.g., 'Human Heart', 'DNA', 'Mitosis', 'Water Molecule'). "
            "Do not write a full sentence, just the name."
        )
        
        response = model.generate_content([
            prompt,
            {
                "mime_type": "image/png",  # Accept png/jpeg/gif bytes
                "data": image_bytes
            }
        ])
        
        concept_name = response.text.strip()
        print(f"[OCR] Gemini Vision extracted concept: {concept_name}")
        return concept_name
    except Exception as e:
        print(f"[OCR] Error calling Gemini Vision: {e}. Falling back to 'Human Heart'.")
        return "Human Heart"
