/**
 * Shared TypeScript interfaces for LumioAR v1.1 API contracts.
 * Matches the FastAPI schemas exactly.
 */

export interface Position {
  x: number;
  y: number;
  z: number;
}

export interface Hotspot {
  label: string;
  description: string;
  position: Position;
}

/** Lightweight concept for list/grid views */
export interface ConceptSummary {
  concept_id: string;
  concept_name: string;
  category: string;
  icon_url: string;
}

/** Search result with match score */
export interface ConceptSearchResult {
  concept_id: string;
  concept_name: string;
  category: string;
  match_score: number;
}

/** POST /api/scan/analyze response */
export interface ScanAnalyzeResponse {
  concept_id: string;
  concept_name: string;
  user_input_normalized: string;
  summary: string;
  key_facts: string[];
  model_tier: 1 | 2;
  model_url: string | null;
  generation_job_id: string | null;
}

/** GET /api/scan/status/{job_id} response */
export interface GenerationStatusResponse {
  job_id: string;
  status: 'pending' | 'generating' | 'complete' | 'failed';
  model_url: string | null;
  progress_percent: number;
}

/** POST /api/ar/launch response */
export interface ARLaunchResponse {
  concept_id: string;
  model_url: string;
  hotspots: Hotspot[];
  voice_script: string;
}

/** Standard API envelope */
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

/** Unity bridge message types */
export type UnityMessageToUnity = {
  type: 'LOAD_CONCEPT';
  concept_id: string;
  model_url: string;
  hotspots: Hotspot[];
  voice_script: string;
};

export type UnityMessageFromUnity =
  | { type: 'AR_READY' }
  | { type: 'AR_ERROR'; message: string }
  | { type: 'AR_EXIT' }
  | { type: 'HOTSPOT_TAPPED'; label: string };
