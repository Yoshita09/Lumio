/**
 * Unity ↔ React Native bridge.
 * Sends messages to Unity AR module and receives callbacks.
 * Stub implementation — Unity team hooks in the native module.
 */

import { UnityMessageToUnity, UnityMessageFromUnity, Hotspot } from '../src/types/api';

type UnityCallback = (message: UnityMessageFromUnity) => void;

let _callback: UnityCallback | null = null;

/**
 * Send a message to the Unity AR module.
 * In production, this calls the native Unity bridge.
 */
export function sendToUnity(message: UnityMessageToUnity): void {
  // Stub: log the message. Unity native module replaces this.
  console.log('[Unity Bridge] Sending to Unity:', message.type, message.concept_id);

  // Simulate AR_READY after a delay for testing
  if (message.type === 'LOAD_CONCEPT' && _callback) {
    setTimeout(() => {
      _callback?.({ type: 'AR_READY' });
    }, 2000);
  }
}

/**
 * Register a callback to receive messages from Unity.
 */
export function onUnityMessage(callback: UnityCallback): () => void {
  _callback = callback;
  // Return unsubscribe function
  return () => { _callback = null; };
}

/**
 * Convenience: load a concept in Unity AR.
 */
export function loadConceptInAR(
  conceptId: string,
  modelUrl: string,
  hotspots: Hotspot[],
  voiceScript: string,
): void {
  sendToUnity({
    type: 'LOAD_CONCEPT',
    concept_id: conceptId,
    model_url: modelUrl,
    hotspots,
    voice_script: voiceScript,
  });
}
