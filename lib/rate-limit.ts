// lib/rate-limit.ts
// Simple in-memory sliding-window rate limiter, keyed per IP (from x-forwarded-for).
// NOTE: state lives in this server process only. It resets on every restart/redeploy
// and is not shared between instances (e.g. multiple serverless instances on Vercel),
// so it is a basic abuse brake, not a hard guarantee.
import { NextResponse } from "next/server";

const hits = new Map<string, number[]>();
const MAX_KEYS = 10_000;

export const RATE_LIMIT_MESSAGE =
  "Too many requests. Please wait a minute and try again.";

type HeaderSource =
  | Headers
  | Record<string, string | string[] | undefined>
  | undefined;

/** Client IP from x-forwarded-for (first entry), then x-real-ip. */
export function getClientIp(headers: HeaderSource): string {
  const read = (name: string): string | undefined => {
    if (!headers) return undefined;
    if (headers instanceof Headers) return headers.get(name) ?? undefined;
    const v = headers[name] ?? headers[name.toLowerCase()];
    return Array.isArray(v) ? v[0] : v;
  };
  const forwarded = read("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return read("x-real-ip")?.trim() || "unknown";
}

/** Records a hit and returns false if the key exceeded `limit` within `windowMs`. */
export function rateLimit(key: string, limit = 5, windowMs = 60_000): boolean {
  const now = Date.now();
  const recent = (hits.get(key) || []).filter((t) => now - t < windowMs);

  if (recent.length >= limit) {
    hits.set(key, recent);
    return false;
  }

  recent.push(now);
  hits.set(key, recent);

  // Keep memory bounded: drop keys with no recent hits.
  if (hits.size > MAX_KEYS) {
    hits.forEach((times, k) => {
      if (times.every((t) => now - t >= windowMs)) hits.delete(k);
    });
  }
  return true;
}

/**
 * For route handlers: returns a 429 response when the caller is over the limit
 * (5 requests per minute per IP by default), or null when the request may proceed.
 */
export function limitRequest(
  request: Request,
  bucket: string,
  limit = 5,
  windowMs = 60_000
): NextResponse | null {
  const ip = getClientIp(request.headers);
  if (rateLimit(`${bucket}:${ip}`, limit, windowMs)) return null;
  return NextResponse.json(
    { error: RATE_LIMIT_MESSAGE },
    { status: 429, headers: { "Retry-After": String(Math.ceil(windowMs / 1000)) } }
  );
}
