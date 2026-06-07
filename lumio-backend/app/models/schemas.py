"""Pydantic request/response models for all LumioAR API endpoints."""

from pydantic import BaseModel, Field
from typing import Optional
from enum import Enum


# --- Shared ---

class Position(BaseModel):
    x: float
    y: float
    z: float


class Hotspot(BaseModel):
    label: str
    description: str
    position: Position


# --- Concepts ---

class ConceptSummary(BaseModel):
    """Lightweight concept for list views."""
    concept_id: str
    concept_name: str
    category: str
    icon_url: str


class ConceptSearchRequest(BaseModel):
    query: str = Field(min_length=1, max_length=200)


class ConceptSearchResult(BaseModel):
    concept_id: str
    concept_name: str
    category: str
    match_score: float = Field(ge=0.0, le=1.0)


# --- Scan ---

class InputType(str, Enum):
    text = "text"
    ocr = "ocr"
    image = "image"


class ScanAnalyzeResponse(BaseModel):
    concept_id: str
    concept_name: str
    user_input_normalized: str
    summary: str
    key_facts: list[str]
    model_tier: int = Field(ge=1, le=2)
    model_url: Optional[str] = None
    generation_job_id: Optional[str] = None


class GenerationStatus(str, Enum):
    pending = "pending"
    generating = "generating"
    complete = "complete"
    failed = "failed"


class GenerationStatusResponse(BaseModel):
    job_id: str
    status: GenerationStatus
    model_url: Optional[str] = None
    progress_percent: int = Field(ge=0, le=100)


# --- AR ---

class ARLaunchRequest(BaseModel):
    concept_id: str


class ARLaunchResponse(BaseModel):
    concept_id: str
    model_url: str
    hotspots: list[Hotspot]
    voice_script: str


# --- API Envelope ---

class ApiResponse(BaseModel):
    """Standard response envelope."""
    success: bool = True
    data: Optional[dict | list] = None
    error: Optional[str] = None
