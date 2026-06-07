/**
 * FastAPI client — all backend API calls.
 * Connects to the backend server with mock fallbacks when offline.
 */

import { ConceptSummary, ScanAnalyzeResponse, ConceptSearchResult, ARLaunchResponse, GenerationStatusResponse, ApiResponse } from '../src/types/api';
import { mockConcepts, mockAnalyze, mockSearchConcepts } from '../src/mocks/conceptMocks';

// In Expo/React Native, localhost refers to the emulator.
// For Android emulator, use 10.0.2.2. For physical devices or iOS, use the machine's IP.
const BASE_URL = 'http://localhost:8080';

/** Helper to wrap fetch requests with JSON parsing and error handling */
async function apiRequest<T>(
  url: string,
  options: RequestInit,
  mockFallback: () => T | Promise<T>
): Promise<T> {
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        'Accept': 'application/json',
        ...(options.headers || {}),
      },
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }

    const json = (await response.json()) as ApiResponse<T>;
    if (json.success && json.data) {
      return json.data;
    } else {
      throw new Error(json.error || 'API response success was false');
    }
  } catch (err) {
    console.warn(`[API Client] Error on ${url}. Falling back to mock data.`, err);
    return await mockFallback();
  }
}

/** GET /api/concepts — returns all Tier 1 concepts */
export async function fetchConcepts(): Promise<ConceptSummary[]> {
  return apiRequest<ConceptSummary[]>(
    `${BASE_URL}/api/concepts`,
    { method: 'GET' },
    () => mockConcepts
  );
}

/** POST /api/concepts/search — fuzzy search */
export async function searchConcepts(query: string): Promise<ConceptSearchResult[]> {
  return apiRequest<ConceptSearchResult[]>(
    `${BASE_URL}/api/concepts/search`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query }),
    },
    () => mockSearchConcepts(query)
  );
}

/** POST /api/scan/analyze — analyze text/image input */
export async function analyzeInput(
  inputType: 'text' | 'ocr' | 'image',
  textInput?: string,
  imageUri?: string,
): Promise<ScanAnalyzeResponse> {
  try {
    const formData = new FormData();
    formData.append('input_type', inputType);
    
    if (inputType === 'text' && textInput) {
      formData.append('text_input', textInput);
    } else if (imageUri) {
      const uriParts = imageUri.split('/');
      const fileName = uriParts[uriParts.length - 1];
      const fileType = fileName.split('.').pop();
      
      // Construct FormData file representation
      formData.append('image_file', {
        uri: imageUri,
        name: fileName,
        type: `image/${fileType === 'jpg' ? 'jpeg' : fileType || 'png'}`,
      } as any);
    }

    const response = await fetch(`${BASE_URL}/api/scan/analyze`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const json = (await response.json()) as ApiResponse<ScanAnalyzeResponse>;
    if (json.success && json.data) {
      return json.data;
    } else {
      throw new Error(json.error || 'Scan analysis failed');
    }
  } catch (err) {
    console.warn('[API Client] Error on analyzeInput. Falling back to mock.', err);
    return mockAnalyze(textInput ?? 'human-heart');
  }
}

/** GET /api/scan/status/{job_id} — check generation status */
export async function fetchGenerationStatus(jobId: string): Promise<GenerationStatusResponse> {
  return apiRequest<GenerationStatusResponse>(
    `${BASE_URL}/api/scan/status/${jobId}`,
    { method: 'GET' },
    () => ({
      job_id: jobId,
      status: 'complete',
      model_url: `https://storage.lumio.dev/models/heart.glb`,
      progress_percent: 100,
    })
  );
}

/** POST /api/ar/launch — get model payload for Unity */
export async function launchAR(conceptId: string): Promise<ARLaunchResponse> {
  return apiRequest<ARLaunchResponse>(
    `${BASE_URL}/api/ar/launch`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ concept_id: conceptId }),
    },
    () => ({
      concept_id: conceptId,
      model_url: `https://storage.lumio.dev/models/${conceptId}.glb`,
      hotspots: [
        {
          label: 'Interactable Point',
          description: 'This is an interactive hotspot for ' + conceptId,
          position: { x: 0, y: 0.5, z: 0 }
        }
      ],
      voice_script: 'Welcome to the AR experience for ' + conceptId + '.',
    })
  );
}
