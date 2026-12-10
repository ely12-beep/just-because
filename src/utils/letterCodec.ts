import { DEFAULT_LETTER } from '../data/defaultLetter';
import type { LetterPage, LetterPayload, WaxTone } from '../types/letter';

const STORAGE_KEY = 'sealed_unfolded_letter_draft_v2';
const HASH_PREFIX = '#letter=';

const VALID_WAX_TONES: WaxTone[] = ['blush', 'berry', 'pearl', 'carmine'];

function toBase64Url(input: string): string {
  const bytes = new TextEncoder().encode(input);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(encoded: string): string {
  const padded = encoded.replace(/-/g, '+').replace(/_/g, '/');
  const padLength = (4 - (padded.length % 4)) % 4;
  const base64 = padded + '='.repeat(padLength);
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

function sanitizeLetter(raw: unknown): LetterPayload | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;

  const pagesRaw = Array.isArray(obj.pages) ? obj.pages : [];
  const pages: LetterPage[] = pagesRaw
    .filter((p): p is Record<string, unknown> => Boolean(p && typeof p === 'object'))
    .map((p, index) => ({
      id: typeof p.id === 'string' && p.id.trim() ? p.id : `page-${index + 1}`,
      chapterLabel:
        typeof p.chapterLabel === 'string' ? p.chapterLabel : `Page ${index + 1}`,
      heading: typeof p.heading === 'string' && p.heading.trim() ? p.heading : undefined,
      body: typeof p.body === 'string' ? p.body : '',
      pullQuote:
        typeof p.pullQuote === 'string' && p.pullQuote.trim() ? p.pullQuote : undefined,
    }))
    .filter((p) => p.body.trim().length > 0 || (p.pullQuote && p.pullQuote.trim().length > 0));

  if (pages.length === 0) return null;

  const waxTone = VALID_WAX_TONES.includes(obj.waxTone as WaxTone)
    ? (obj.waxTone as WaxTone)
    : DEFAULT_LETTER.waxTone;

  return {
    recipientName:
      typeof obj.recipientName === 'string' && obj.recipientName.trim()
        ? obj.recipientName.slice(0, 80)
        : DEFAULT_LETTER.recipientName,
    senderName:
      typeof obj.senderName === 'string' && obj.senderName.trim()
        ? obj.senderName.slice(0, 80)
        : DEFAULT_LETTER.senderName,
    dateLabel:
      typeof obj.dateLabel === 'string' && obj.dateLabel.trim()
        ? obj.dateLabel.slice(0, 80)
        : DEFAULT_LETTER.dateLabel,
    salutation:
      typeof obj.salutation === 'string' && obj.salutation.trim()
        ? obj.salutation.slice(0, 120)
        : DEFAULT_LETTER.salutation,
    waxInitial:
      typeof obj.waxInitial === 'string' && obj.waxInitial.trim()
        ? obj.waxInitial.trim().slice(0, 2).toUpperCase()
        : DEFAULT_LETTER.waxInitial,
    waxTone,
    pages,
    closingLine:
      typeof obj.closingLine === 'string' && obj.closingLine.trim()
        ? obj.closingLine.slice(0, 120)
        : DEFAULT_LETTER.closingLine,
    postscript: typeof obj.postscript === 'string' ? obj.postscript.slice(0, 400) : '',
  };
}

export function encodeLetterToHash(letter: LetterPayload): string {
  const json = JSON.stringify(letter);
  return `${HASH_PREFIX}${toBase64Url(json)}`;
}

export function decodeLetterFromHash(hash: string): LetterPayload | null {
  if (!hash || !hash.startsWith(HASH_PREFIX)) return null;
  try {
    const encoded = hash.slice(HASH_PREFIX.length);
    const json = fromBase64Url(encoded);
    const parsed = JSON.parse(json) as unknown;
    return sanitizeLetter(parsed);
  } catch {
    return null;
  }
}

export function buildShareUrl(letter: LetterPayload): string {
  const baseUrl = `${window.location.origin}${window.location.pathname}`;
  return `${baseUrl}${encodeLetterToHash(letter)}`;
}

export function loadInitialLetter(): { letter: LetterPayload; fromSharedLink: boolean } {
  const fromHash = decodeLetterFromHash(window.location.hash);
  if (fromHash) {
    return { letter: fromHash, fromSharedLink: true };
  }

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = sanitizeLetter(JSON.parse(saved));
      if (parsed) {
        return { letter: parsed, fromSharedLink: false };
      }
    }
  } catch {
    // Ignore storage read issues
  }

  return { letter: DEFAULT_LETTER, fromSharedLink: false };
}

export function saveDraftToStorage(letter: LetterPayload): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(letter));
  } catch {
    // Ignore quota or storage restriction issues
  }
}

export function clearDraftStorage(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage issues
  }
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}
