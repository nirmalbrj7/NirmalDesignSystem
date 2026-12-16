// Shared data and helpers for the Records components (sync, severity, location, signature).

export type SyncState = 'device' | 'queued' | 'syncing' | 'synced' | 'conflict' | 'offline' | 'error';

/** Default icon and words for each sync state. Words say where the record is, never more than is true. */
export const SYNC_STATES: Record<SyncState, { icon: string; label: string }> = {
  device: { icon: 'smartphone', label: 'Saved on this device' },
  queued: { icon: 'clock', label: 'Waiting to send' },
  syncing: { icon: 'sync', label: 'Sending' },
  synced: { icon: 'success', label: 'Synced' },
  conflict: { icon: 'warning', label: 'Changed by someone else' },
  offline: { icon: 'cloud-off', label: 'Offline · your work is safe' },
  error: { icon: 'error', label: 'Needs a fix' },
};

export interface SeverityLevel { value: string; level: 0 | 1 | 2 | 3 | 4; label: string; description?: string; }

/** A five-grade building damage scale; replace the words to fit the assessment method in use. */
export const DAMAGE_LEVELS: SeverityLevel[] = [
  { value: 'none', level: 0, label: 'None', description: 'No visible damage' },
  { value: 'minor', level: 1, label: 'Minor', description: 'Hairline cracks, plaster fallen' },
  { value: 'moderate', level: 2, label: 'Moderate', description: 'Wide cracks, safe to enter' },
  { value: 'severe', level: 3, label: 'Severe', description: 'Walls cracked through, unsafe to sleep in' },
  { value: 'collapsed', level: 4, label: 'Collapsed', description: 'Do not enter' },
];

/** Location accuracy in words and a 0–100 meter fill: under 10 m good, under 30 m fair, else poor. */
export function geoQuality(accuracy?: number): { word: 'Good' | 'Fair' | 'Poor' | 'Waiting'; tone: 'success' | 'warning' | 'danger' | 'neutral'; fill: number } {
  if (accuracy == null || !isFinite(accuracy)) return { word: 'Waiting', tone: 'neutral', fill: 0 };
  if (accuracy <= 10) return { word: 'Good', tone: 'success', fill: Math.round(100 - accuracy * 2) };
  if (accuracy <= 30) return { word: 'Fair', tone: 'warning', fill: Math.round(70 - (accuracy - 10)) };
  return { word: 'Poor', tone: 'danger', fill: 20 };
}

/** "27.67102° N, 85.42981° E" from decimal degrees. */
export function formatCoords(lat: number, lng: number, digits = 5): string {
  return `${Math.abs(lat).toFixed(digits)}° ${lat >= 0 ? 'N' : 'S'}, ${Math.abs(lng).toFixed(digits)}° ${lng >= 0 ? 'E' : 'W'}`;
}

/**
 * Lets a person draw on a canvas with a finger, stylus or mouse. Calls onChange(true) after the
 * first stroke. Returns { clear, destroy }.
 */
export function wireSignature(canvas: HTMLCanvasElement, onChange?: (signed: boolean) => void): { clear(): void; destroy(): void } {
  const ctx = canvas.getContext('2d');
  if (!ctx) return { clear() {}, destroy() {} };
  let down = false; let inked = false;
  const pos = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) * canvas.width / r.width, (e.clientY - r.top) * canvas.height / r.height]; };
  const start = (e: PointerEvent) => {
    down = true; canvas.setPointerCapture?.(e.pointerId);
    const [x, y] = pos(e);
    ctx.lineWidth = 2.5; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.strokeStyle = getComputedStyle(canvas).getPropertyValue('--nds-text').trim() || '#000';
    ctx.beginPath(); ctx.moveTo(x, y);
  };
  const move = (e: PointerEvent) => { if (!down) return; const [x, y] = pos(e); ctx.lineTo(x, y); ctx.stroke(); inked = true; };
  const end = () => { if (down && inked) onChange?.(true); down = false; };
  canvas.addEventListener('pointerdown', start); canvas.addEventListener('pointermove', move);
  canvas.addEventListener('pointerup', end); canvas.addEventListener('pointercancel', end);
  return {
    clear() { ctx.clearRect(0, 0, canvas.width, canvas.height); inked = false; onChange?.(false); },
    destroy() { canvas.removeEventListener('pointerdown', start); canvas.removeEventListener('pointermove', move); canvas.removeEventListener('pointerup', end); canvas.removeEventListener('pointercancel', end); },
  };
}
