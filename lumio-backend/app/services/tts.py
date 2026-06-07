"""
TTS Script Generation Service.
Generates an audio voice-over script for educational AR concepts using Gemini.
"""

import os
import google.generativeai as genai

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "")


async def generate_voice_script(concept_name: str) -> str:
    """
    Generate an engaging educational voice-over script for a concept.
    Designed for an interactive AR avatar/companion.
    """
    if not GEMINI_API_KEY:
        print("[TTS] GEMINI_API_KEY not set. Returning fallback voice script.")
        return f"Welcome to the interactive exploration of {concept_name}. Let's dive in and examine its key components in AR!"

    try:
        genai.configure(api_key=GEMINI_API_KEY)
        model = genai.GenerativeModel("gemini-1.5-flash")
        
        prompt = (
            f"Write a short, engaging, educational narration script (approximately 60-80 words) "
            f"explaining the scientific concept '{concept_name}' to a high school student. "
            f"It should sound like an AR tour guide explaining a 3D model. "
            f"Keep it conversational and return ONLY the narration text. Do not include any intros or labels."
        )
        
        response = model.generate_content(prompt)
        script = response.text.strip()
        print(f"[TTS] Generated script for '{concept_name}': {script}")
        return script
    except Exception as e:
        print(f"[TTS] Error calling Gemini for script generation: {e}")
        return f"This is the 3D representation of {concept_name}. Observe its structure and interact with the hotspots to learn more."
