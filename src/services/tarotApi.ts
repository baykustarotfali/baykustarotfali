import type { ReadingRequest, NarrativeReadingResult } from '../types/tarot';
import { createMajorLocalReading, createMinorLocalReading } from '../engine/tarotInterpreter';

export async function requestReading(payload: ReadingRequest): Promise<NarrativeReadingResult> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 14000);
  try {
    const res = await fetch('/api/tarot-reading', {
      method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload), signal:controller.signal
    });
    if(!res.ok) throw new Error(`HTTP ${res.status}`);
    const data=await res.json() as NarrativeReadingResult;
    if(!Array.isArray(data?.paragraphs)||data.paragraphs.length<2||!data.quote) throw new Error('Invalid response');
    return data;
  } catch {
    return payload.phase==='major' ? createMajorLocalReading(payload) : createMinorLocalReading(payload);
  } finally { window.clearTimeout(timer); }
}
