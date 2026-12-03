import crypto from 'node:crypto';

export type OtpSessionStatus =
  | 'WAITING_FOR_MESSAGE'
  | 'OTP_SENT'
  | 'VERIFIED'
  | 'EXPIRED'
  | 'LOCKED';

export interface OtpSession {
  sessionId: string; // Signed stateless session token so verification works across Vercel serverless lambdas
  phone: string; // E.164 digits only, e.g. "919876543210"
  displayPhone: string; // Formatted for UI, e.g. "+91 9876543210"
  challengeCode: string; // e.g. "SLTM-4K9PA7M2Q8"
  bucket: number; // 5-minute time bucket used to bind challenge + OTP
  status: OtpSessionStatus;
  createdAt: number;
  expiresAt: number;
  otpSentAt?: number;
  attempts: number;
  maxAttempts: number;
  lastError?: string;
}

export interface ResidentProfile {
  name: string;
  phone: string;
  roomNumber: string;
  status: string;
}

export interface WhatsAppConfig {
  phoneNumberId: string;
  accessToken: string;
  businessPhone: string;
  webhookVerifyToken: string;
  appSecret?: string;
  graphApiVersion: string;
}

interface SignedSessionPayload {
  sid: string;
  phone: string;
  displayPhone: string;
  challengeCode: string;
  bucket: number;
  iat: number;
  exp: number;
}

const BUCKET_MS = 5 * 60 * 1000; // 5-minute window
const SESSION_TTL_MS = 10 * 60 * 1000; // 10 minutes (covers current + previous bucket)
const RESEND_COOLDOWN_MS = 20 * 1000; // 20 seconds per phone on warm instance
const MAX_OTP_ATTEMPTS = 5;

const CHALLENGE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // 32 chars (no 0/O/1/I)

interface OtpStoreState {
  sessionsBySid: Map<string, OtpSession>;
  sidByChallenge: Map<string, string>;
  consumedSids: Map<string, number>;
  attemptsBySid: Map<string, number>;
  lastRequestedAtByPhone: Map<string, number>;
}

const globalForOtp = globalThis as typeof globalThis & {
  __saltmereOtpStoreV2?: OtpStoreState;
};

function getStore(): OtpStoreState {
  if (!globalForOtp.__saltmereOtpStoreV2) {
    globalForOtp.__saltmereOtpStoreV2 = {
      sessionsBySid: new Map(),
      sidByChallenge: new Map(),
      consumedSids: new Map(),
      attemptsBySid: new Map(),
      lastRequestedAtByPhone: new Map(),
    };
  }
  return globalForOtp.__saltmereOtpStoreV2;
}

function getSigningSecret(): string {
  return (
    process.env.AUTH_JWT_SECRET?.trim() ||
    process.env.WHATSAPP_APP_SECRET?.trim() ||
    process.env.WHATSAPP_WEBHOOK_VERIFY_TOKEN?.trim() ||
    'saltmere-dev-fallback-secret-change-in-prod'
  );
}

/**
 * Normalizes any phone string (e.g. "+91 98765 43210") into digits-only E.164 format ("919876543210").
 */
export function normalizePhone(raw: string): string {
  return raw.replace(/[^0-9]/g, '');
}

/**
 * Validates that a normalized phone number looks like a valid international E.164 number (10-15 digits).
 */
export function isValidE164Digits(digits: string): boolean {
  return /^[1-9][0-9]{9,14}$/.test(digits);
}

/**
 * Reads Meta WhatsApp Cloud API configuration from server environment variables.
 */
export function getWhatsAppConfig():
  | { configured: true; config: WhatsAppConfig }
  | { configured: false; missing: string[] } {
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID?.trim() || '';
  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN?.trim() || '';
  const businessPhone = normalizePhone(process.env.WHATSAPP_BUSINESS_PHONE?.trim() || '');
  const webhookVerifyToken = process.env.WHATSAPP_WEBHOOK_VERIFY_TOKEN?.trim() || '';
  const appSecret = process.env.WHATSAPP_APP_SECRET?.trim() || undefined;
  const graphApiVersion = process.env.WHATSAPP_GRAPH_API_VERSION?.trim() || 'v25.0';

  const missing: string[] = [];
  if (!phoneNumberId) missing.push('WHATSAPP_PHONE_NUMBER_ID');
  if (!accessToken) missing.push('WHATSAPP_ACCESS_TOKEN');
  if (!businessPhone) missing.push('WHATSAPP_BUSINESS_PHONE');
  if (!webhookVerifyToken) missing.push('WHATSAPP_WEBHOOK_VERIFY_TOKEN');

  if (missing.length > 0) {
    return { configured: false, missing };
  }

  return {
    configured: true,
    config: {
      phoneNumberId,
      accessToken,
      businessPhone,
      webhookVerifyToken,
      appSecret,
      graphApiVersion,
    },
  };
}

function bytesToAlphabet(buf: Buffer, length: number): string {
  let out = '';
  for (let i = 0; i < length; i++) {
    out += CHALLENGE_ALPHABET[buf[i] % CHALLENGE_ALPHABET.length];
  }
  return out;
}

function safeEqualString(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function safeEqualHex(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'hex');
  const bufB = Buffer.from(b, 'hex');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function computeChallengeMac(phone: string, nonce: string, bucket: number): string {
  const digest = crypto
    .createHmac('sha256', getSigningSecret())
    .update(`challenge:${phone}:${nonce}:${bucket}`)
    .digest();
  return bytesToAlphabet(digest, 6);
}

/**
 * Generates a stateless HMAC-bound challenge code: SLTM-<4-char nonce><6-char MAC>.
 * Allows the WhatsApp webhook on any Vercel serverless lambda to verify both the code
 * and the sender's phone number without needing shared memory or a database.
 */
function generateStatelessChallengeCode(phone: string, bucket: number): string {
  const nonce = bytesToAlphabet(crypto.randomBytes(4), 4);
  const mac = computeChallengeMac(phone, nonce, bucket);
  return `SLTM-${nonce}${mac}`;
}

/**
 * Deterministically derives a cryptographically strong 6-digit OTP from
 * (AUTH_JWT_SECRET, phone, challengeCode, bucket).
 * Only the server knows AUTH_JWT_SECRET, and the derived OTP is only sent
 * to the verified WhatsApp sender via Meta Cloud API.
 */
export function deriveStatelessOtp(
  phone: string,
  challengeCode: string,
  bucket: number
): string {
  const digest = crypto
    .createHmac('sha256', getSigningSecret())
    .update(`otp:${phone}:${challengeCode}:${bucket}`)
    .digest();
  const num = digest.readUInt32BE(0) % 900000;
  return String(100000 + num);
}

function signSessionToken(payload: SignedSessionPayload): string {
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(`session:${encoded}`)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

function parseSessionToken(token: string): SignedSessionPayload | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;

  const expectedSig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(`session:${encoded}`)
    .digest('base64url');

  if (!safeEqualString(sig, expectedSig)) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, 'base64url').toString('utf8')
    ) as SignedSessionPayload;
    if (
      !parsed?.sid ||
      !parsed?.phone ||
      !parsed?.challengeCode ||
      typeof parsed?.bucket !== 'number' ||
      typeof parsed?.exp !== 'number'
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function cleanupExpiredCache(): void {
  const store = getStore();
  const now = Date.now();
  for (const [sid, session] of store.sessionsBySid.entries()) {
    if (now > session.expiresAt + 60_000) {
      store.sessionsBySid.delete(sid);
      store.sidByChallenge.delete(session.challengeCode);
      store.attemptsBySid.delete(sid);
    }
  }
  for (const [sid, exp] of store.consumedSids.entries()) {
    if (now > exp + 60_000) {
      store.consumedSids.delete(sid);
    }
  }
}

/**
 * Creates a new WhatsApp Reply-to-Verify login session.
 * Works both locally and across Vercel serverless functions.
 */
export function createOtpSession(rawPhone: string):
  | { ok: true; session: OtpSession }
  | { ok: false; status: number; error: string; retryAfterSeconds?: number } {
  cleanupExpiredCache();

  const normalized = normalizePhone(rawPhone);
  if (!isValidE164Digits(normalized)) {
    return {
      ok: false,
      status: 400,
      error: 'Please enter a valid mobile number with country code.',
    };
  }

  const store = getStore();
  const now = Date.now();
  const lastRequest = store.lastRequestedAtByPhone.get(normalized);
  if (lastRequest && now - lastRequest < RESEND_COOLDOWN_MS) {
    const retryAfterSeconds = Math.ceil((RESEND_COOLDOWN_MS - (now - lastRequest)) / 1000);
    return {
      ok: false,
      status: 429,
      error: `Please wait ${retryAfterSeconds}s before requesting another verification code.`,
      retryAfterSeconds,
    };
  }

  const sid = crypto.randomBytes(12).toString('hex');
  const bucket = Math.floor(now / BUCKET_MS);
  const challengeCode = generateStatelessChallengeCode(normalized, bucket);
  const expiresAt = now + SESSION_TTL_MS;

  const sessionId = signSessionToken({
    sid,
    phone: normalized,
    displayPhone: rawPhone.trim(),
    challengeCode,
    bucket,
    iat: now,
    exp: expiresAt,
  });

  const session: OtpSession = {
    sessionId,
    phone: normalized,
    displayPhone: rawPhone.trim(),
    challengeCode,
    bucket,
    status: 'WAITING_FOR_MESSAGE',
    createdAt: now,
    expiresAt,
    attempts: 0,
    maxAttempts: MAX_OTP_ATTEMPTS,
  };

  store.sessionsBySid.set(sid, session);
  store.sidByChallenge.set(challengeCode, sid);
  store.lastRequestedAtByPhone.set(normalized, now);

  return { ok: true, session };
}

export function getOtpSession(sessionToken: string): OtpSession | null {
  cleanupExpiredCache();
  const payload = parseSessionToken(sessionToken);
  if (!payload) return null;

  const store = getStore();
  const now = Date.now();
  const cached = store.sessionsBySid.get(payload.sid);

  if (cached) {
    if (now > cached.expiresAt && cached.status !== 'VERIFIED') {
      cached.status = 'EXPIRED';
    }
    return cached;
  }

  // Reconstruct stateless session when polled on a different Vercel serverless instance
  const isConsumed = store.consumedSids.has(payload.sid);
  const attempts = store.attemptsBySid.get(payload.sid) ?? 0;
  let status: OtpSessionStatus = 'WAITING_FOR_MESSAGE';
  if (isConsumed) {
    status = 'VERIFIED';
  } else if (attempts >= MAX_OTP_ATTEMPTS) {
    status = 'LOCKED';
  } else if (now > payload.exp) {
    status = 'EXPIRED';
  }

  return {
    sessionId: sessionToken,
    phone: payload.phone,
    displayPhone: payload.displayPhone,
    challengeCode: payload.challengeCode,
    bucket: payload.bucket,
    status,
    createdAt: payload.iat,
    expiresAt: payload.exp,
    attempts,
    maxAttempts: MAX_OTP_ATTEMPTS,
  };
}

/**
 * Extracts a challenge code (e.g. SLTM-4K9PA7M2Q8) from an incoming WhatsApp message body.
 */
export function extractChallengeCode(messageBody: string): string | null {
  const match = messageBody.toUpperCase().match(/SLTM-[A-Z0-9]{10}/);
  return match ? match[0] : null;
}

/**
 * Matches an incoming WhatsApp verification message against either the local session cache
 * or statelessly via HMAC(secret, senderPhone + nonce + bucket) so it works on Vercel Serverless.
 */
export function matchIncomingChallenge(
  senderPhoneRaw: string,
  messageBody: string
):
  | { outcome: 'MATCHED'; session: OtpSession }
  | { outcome: 'PHONE_MISMATCH'; senderPhone: string; session?: OtpSession }
  | { outcome: 'EXPIRED' }
  | { outcome: 'NOT_FOUND' } {
  cleanupExpiredCache();
  const code = extractChallengeCode(messageBody);
  if (!code) return { outcome: 'NOT_FOUND' };

  const senderPhone = normalizePhone(senderPhoneRaw);
  const store = getStore();

  // 1. Check in-memory session cache first (gives instant UI status update on warm/single instance)
  const cachedSid = store.sidByChallenge.get(code);
  if (cachedSid) {
    const cachedSession = store.sessionsBySid.get(cachedSid);
    if (cachedSession) {
      if (Date.now() > cachedSession.expiresAt) {
        cachedSession.status = 'EXPIRED';
        return { outcome: 'EXPIRED' };
      }
      if (senderPhone !== cachedSession.phone) {
        cachedSession.lastError =
          'Message received from a different WhatsApp number than the one entered. Please use the same phone number.';
        return {
          outcome: 'PHONE_MISMATCH',
          senderPhone,
          session: cachedSession,
        };
      }
      return { outcome: 'MATCHED', session: cachedSession };
    }
  }

  // 2. Stateless HMAC verification across Vercel serverless instances
  const bodyPart = code.slice('SLTM-'.length); // 10 chars = 4-char nonce + 6-char MAC
  const nonce = bodyPart.slice(0, 4);
  const receivedMac = bodyPart.slice(4, 10);
  const currentBucket = Math.floor(Date.now() / BUCKET_MS);

  for (const candidateBucket of [currentBucket, currentBucket - 1]) {
    const expectedMac = computeChallengeMac(senderPhone, nonce, candidateBucket);
    if (safeEqualString(receivedMac, expectedMac)) {
      const now = Date.now();
      const syntheticSession: OtpSession = {
        sessionId: '',
        phone: senderPhone,
        displayPhone: `+${senderPhone}`,
        challengeCode: code,
        bucket: candidateBucket,
        status: 'WAITING_FOR_MESSAGE',
        createdAt: candidateBucket * BUCKET_MS,
        expiresAt: now + SESSION_TTL_MS,
        attempts: 0,
        maxAttempts: MAX_OTP_ATTEMPTS,
      };
      return { outcome: 'MATCHED', session: syntheticSession };
    }
  }

  // Check if it was valid in an older bucket (expired) vs wrong phone number
  for (let older = 2; older <= 6; older++) {
    const expectedMac = computeChallengeMac(senderPhone, nonce, currentBucket - older);
    if (safeEqualString(receivedMac, expectedMac)) {
      return { outcome: 'EXPIRED' };
    }
  }

  return { outcome: 'PHONE_MISMATCH', senderPhone };
}

/**
 * Generates the deterministic 6-digit OTP for a matched session and marks it sent.
 */
export function issueOtpForSession(session: OtpSession): string {
  const otp = deriveStatelessOtp(session.phone, session.challengeCode, session.bucket);
  session.otpSentAt = Date.now();
  session.status = 'OTP_SENT';
  session.lastError = undefined;
  return otp;
}

/**
 * Verifies a 6-digit OTP submitted by the resident.
 * Works reliably across Vercel serverless lambdas using the signed session token.
 */
export function verifySessionOtp(
  sessionToken: string,
  rawPhone: string,
  otp: string
):
  | { ok: true; session: OtpSession }
  | { ok: false; status: number; error: string } {
  cleanupExpiredCache();
  const payload = parseSessionToken(sessionToken);

  if (!payload) {
    return {
      ok: false,
      status: 400,
      error: 'Verification session expired or invalid. Please request a new WhatsApp code.',
    };
  }

  const normalizedPhone = normalizePhone(rawPhone);
  if (payload.phone !== normalizedPhone) {
    return {
      ok: false,
      status: 400,
      error: 'Phone number does not match this verification session.',
    };
  }

  const store = getStore();
  if (store.consumedSids.has(payload.sid)) {
    return {
      ok: false,
      status: 400,
      error: 'This verification code has already been used. Please request a new code to log in again.',
    };
  }

  if (Date.now() > payload.exp) {
    const cached = store.sessionsBySid.get(payload.sid);
    if (cached) cached.status = 'EXPIRED';
    return {
      ok: false,
      status: 400,
      error: 'Verification code has expired. Please request a new code via WhatsApp.',
    };
  }

  const attempts = store.attemptsBySid.get(payload.sid) ?? 0;
  if (attempts >= MAX_OTP_ATTEMPTS) {
    return {
      ok: false,
      status: 429,
      error: 'Too many incorrect attempts. Please start over and request a new WhatsApp code.',
    };
  }

  const cleanOtp = otp.replace(/[^0-9]/g, '');
  if (cleanOtp.length !== 6) {
    return {
      ok: false,
      status: 400,
      error: 'Please enter a valid 6-digit verification code.',
    };
  }

  const expectedOtp = deriveStatelessOtp(payload.phone, payload.challengeCode, payload.bucket);
  if (!safeEqualString(cleanOtp, expectedOtp)) {
    const nextAttempts = attempts + 1;
    store.attemptsBySid.set(payload.sid, nextAttempts);
    const remaining = MAX_OTP_ATTEMPTS - nextAttempts;
    const cached = store.sessionsBySid.get(payload.sid);
    if (cached) {
      cached.attempts = nextAttempts;
      if (remaining <= 0) cached.status = 'LOCKED';
    }

    if (remaining <= 0) {
      return {
        ok: false,
        status: 429,
        error: 'Too many incorrect attempts. Please start over and request a new WhatsApp code.',
      };
    }

    return {
      ok: false,
      status: 401,
      error: `Invalid verification code. ${remaining} ${remaining === 1 ? 'attempt' : 'attempts'} remaining.`,
    };
  }

  // Mark consumed on this instance
  store.consumedSids.set(payload.sid, payload.exp);
  store.sidByChallenge.delete(payload.challengeCode);
  const cached = store.sessionsBySid.get(payload.sid);
  if (cached) {
    cached.status = 'VERIFIED';
  }

  return {
    ok: true,
    session: cached ?? {
      sessionId: sessionToken,
      phone: payload.phone,
      displayPhone: payload.displayPhone,
      challengeCode: payload.challengeCode,
      bucket: payload.bucket,
      status: 'VERIFIED',
      createdAt: payload.iat,
      expiresAt: payload.exp,
      attempts,
      maxAttempts: MAX_OTP_ATTEMPTS,
    },
  };
}

/**
 * Verifies Meta's X-Hub-Signature-256 webhook header if WHATSAPP_APP_SECRET is configured.
 */
export function verifyMetaWebhookSignature(
  rawBody: string,
  signatureHeader: string | null,
  appSecret: string
): boolean {
  if (!signatureHeader || !signatureHeader.startsWith('sha256=')) {
    return false;
  }
  const receivedHex = signatureHeader.slice('sha256='.length).trim();
  const expectedHex = crypto
    .createHmac('sha256', appSecret)
    .update(rawBody, 'utf8')
    .digest('hex');

  if (receivedHex.length !== expectedHex.length) {
    return false;
  }
  return safeEqualHex(receivedHex, expectedHex);
}

/**
 * Sends a free-form WhatsApp text reply via Meta Cloud API inside the free 24-hour customer service window.
 */
export async function sendWhatsAppTextMessage(
  toPhoneDigits: string,
  bodyText: string,
  config: WhatsAppConfig
): Promise<{ ok: true; messageId?: string } | { ok: false; error: string }> {
  const endpoint = `https://graph.facebook.com/${config.graphApiVersion}/${config.phoneNumberId}/messages`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${config.accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      recipient_type: 'individual',
      to: toPhoneDigits,
      type: 'text',
      text: {
        preview_url: false,
        body: bodyText,
      },
    }),
  });

  if (!response.ok) {
    let errorDetail = `Meta API HTTP ${response.status}`;
    try {
      const data = await response.json();
      if (data?.error?.message) {
        errorDetail = data.error.message;
      }
    } catch {
      // ignore JSON parse errors
    }
    return { ok: false, error: errorDetail };
  }

  try {
    const data = await response.json();
    return { ok: true, messageId: data?.messages?.[0]?.id };
  } catch {
    return { ok: true };
  }
}

/**
 * Builds the wa.me deep link that opens WhatsApp with a pre-filled verification message.
 */
export function buildWhatsAppVerifyUrl(businessPhoneDigits: string, challengeCode: string): string {
  const prefilledText = `Verify Saltmere Login: ${challengeCode}`;
  return `https://wa.me/${businessPhoneDigits}?text=${encodeURIComponent(prefilledText)}`;
}

/**
 * Creates a compact HMAC-SHA256 signed JWT-style token for the authenticated resident.
 */
export function signResidentToken(resident: ResidentProfile): string {
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const nowSec = Math.floor(Date.now() / 1000);
  const payload = Buffer.from(
    JSON.stringify({
      sub: resident.phone,
      name: resident.name,
      roomNumber: resident.roomNumber,
      role: 'RESIDENT',
      iat: nowSec,
      exp: nowSec + 7 * 24 * 60 * 60, // 7 days
    })
  ).toString('base64url');

  const signature = crypto
    .createHmac('sha256', getSigningSecret())
    .update(`${header}.${payload}`)
    .digest('base64url');

  return `${header}.${payload}.${signature}`;
}

/**
 * Best-effort resident lookup against the internal backend on port 5000 (if configured & reachable).
 * Falls back cleanly to a verified resident record with the authenticated phone number.
 */
export async function resolveResidentProfile(
  normalizedPhone: string,
  displayPhone: string
): Promise<ResidentProfile> {
  const backendBase = process.env.BACKEND_INTERNAL_URL?.trim()?.replace(/\/+$/, '');
  if (!backendBase) {
    return {
      name: 'Saltmere Resident',
      phone: displayPhone,
      roomNumber: 'Resident',
      status: 'VERIFIED',
    };
  }

  const last10 = normalizedPhone.slice(-10);

  const fetchWithTimeout = async (url: string) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2000);
    try {
      const res = await fetch(url, { signal: controller.signal, cache: 'no-store' });
      if (!res.ok) return null;
      return await res.json();
    } catch {
      return null;
    } finally {
      clearTimeout(timer);
    }
  };

  const bookings = await fetchWithTimeout(
    `${backendBase}/bookings?search=${encodeURIComponent(last10)}`
  );
  if (Array.isArray(bookings)) {
    const matched = bookings.find(
      (b: { residentPhone?: string }) =>
        b?.residentPhone && normalizePhone(b.residentPhone).endsWith(last10)
    );
    if (matched) {
      return {
        name: matched.residentName || 'Saltmere Resident',
        phone: displayPhone,
        roomNumber: matched.room?.roomNumber || 'Assigned',
        status: matched.status || 'VERIFIED',
      };
    }
  }

  const admissions = await fetchWithTimeout(
    `${backendBase}/admissions?search=${encodeURIComponent(last10)}`
  );
  if (Array.isArray(admissions)) {
    const matched = admissions.find(
      (a: { phone?: string }) => a?.phone && normalizePhone(a.phone).endsWith(last10)
    );
    if (matched) {
      return {
        name: matched.fullName || 'Saltmere Resident',
        phone: displayPhone,
        roomNumber: matched.assignedRoom?.roomNumber || 'Pending',
        status: matched.status || 'VERIFIED',
      };
    }
  }

  return {
    name: 'Saltmere Resident',
    phone: displayPhone,
    roomNumber: 'Resident',
    status: 'VERIFIED',
  };
}
