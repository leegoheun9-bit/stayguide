import LZString from 'lz-string';
import type { GuideData } from '../types';

const MAX_PAYLOAD = 6000;

/**
 * The guide lives entirely in the link. Nothing is uploaded or stored on a
 * server: the object is JSON → LZ compressed → URL-safe base64.
 */
export function encodeGuide(data: GuideData): string {
  return LZString.compressToEncodedURIComponent(JSON.stringify(data));
}

export function decodeGuide(payload: string): GuideData | null {
  if (!payload || payload.length > MAX_PAYLOAD) return null;
  try {
    const json = LZString.decompressFromEncodedURIComponent(payload);
    if (!json) return null;
    const raw = JSON.parse(json) as Partial<GuideData>;
    return normalize(raw);
  } catch {
    return null;
  }
}

const str = (v: unknown, fallback = ''): string => (typeof v === 'string' ? v : fallback);
const list = (v: unknown): string[] =>
  Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string' && x.trim().length > 0).slice(0, 40) : [];

export function normalize(raw: Partial<GuideData>): GuideData {
  return {
    v: 1,
    name: str(raw.name).slice(0, 120),
    tagline: str(raw.tagline).slice(0, 200),
    city: str(raw.city).slice(0, 120),
    address: str(raw.address).slice(0, 240),
    contact: str(raw.contact).slice(0, 200),
    checkIn: str(raw.checkIn, '16:00').slice(0, 10),
    checkOut: str(raw.checkOut, '11:00').slice(0, 10),
    wifiName: str(raw.wifiName).slice(0, 80),
    wifiPass: str(raw.wifiPass).slice(0, 80),
    rules: list(raw.rules).slice(0, 20),
    customRules: list(raw.customRules).map((s) => s.slice(0, 200)).slice(0, 10),
    transport: list(raw.transport).map((s) => s.slice(0, 240)).slice(0, 12),
    food: list(raw.food).map((s) => s.slice(0, 240)).slice(0, 12),
    nearby: list(raw.nearby).map((s) => s.slice(0, 240)).slice(0, 12),
    hostNote: str(raw.hostNote).slice(0, 400),
    kPortrait: raw.kPortrait === true,
  };
}

export function shareUrl(data: GuideData): string {
  const base = `${window.location.origin}${window.location.pathname}`;
  return `${base}#/g/${encodeGuide(data)}`;
}

export function bytesOf(url: string): number {
  return new TextEncoder().encode(url).length;
}
