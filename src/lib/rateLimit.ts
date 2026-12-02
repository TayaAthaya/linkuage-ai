import { NextRequest } from "next/server";
import { headers } from "next/headers";

// Simple in-memory rate limiting (use Redis in production)
// This resets on server restart - for demo/dev purposes
const usageMap = new Map<string, { count: number; resetAt: number }>();

const DAILY_LIMIT = parseInt(process.env.DAILY_LIMIT || "10", 10);
const DAY_MS = 24 * 60 * 60 * 1000;

function getIdentifier(req: NextRequest): string {
  // Use IP as anonymous identifier
  const forwarded = req.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
  return `anon:${ip}`;
}

function getOrCreateEntry(id: string) {
  const now = Date.now();
  const entry = usageMap.get(id);
  
  if (!entry || entry.resetAt < now) {
    const newEntry = { count: 0, resetAt: now + DAY_MS };
    usageMap.set(id, newEntry);
    return newEntry;
  }
  
  return entry;
}

export async function getRemainingQuota(req: NextRequest): Promise<{ remaining: number; resetAt: string }> {
  const id = getIdentifier(req);
  const entry = getOrCreateEntry(id);
  const remaining = Math.max(0, DAILY_LIMIT - entry.count);
  return {
    remaining,
    resetAt: new Date(entry.resetAt).toISOString(),
  };
}

export async function decrementQuota(req: NextRequest): Promise<{ remaining: number; resetAt: string }> {
  const id = getIdentifier(req);
  const entry = getOrCreateEntry(id);
  entry.count = Math.min(entry.count + 1, DAILY_LIMIT);
  usageMap.set(id, entry);
  const remaining = Math.max(0, DAILY_LIMIT - entry.count);
  return {
    remaining,
    resetAt: new Date(entry.resetAt).toISOString(),
  };
}
