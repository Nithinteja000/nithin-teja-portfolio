import crypto from 'crypto';

const WINDOW_SECONDS = 3600; // 1 hour
const MAX_REQUESTS = 5; // 5 submissions / IP / hour (PRD §14 & §20)

interface MemoryBucket {
  count: number;
  resetAt: number;
}

const memoryStore = new Map<string, MemoryBucket>();

const MAX_MEMORY_ENTRIES = 5000;

export function hashIp(ip: string): string {
  return crypto.createHash('sha256').update(ip || 'unknown').digest('hex').slice(0, 16);
}

function pruneMemoryStore(now: number) {
  if (memoryStore.size < MAX_MEMORY_ENTRIES) return;
  for (const [k, bucket] of memoryStore.entries()) {
    if (bucket.resetAt <= now) {
      memoryStore.delete(k);
    }
  }
  if (memoryStore.size >= MAX_MEMORY_ENTRIES) {
    const oldestKey = memoryStore.keys().next().value;
    if (oldestKey) memoryStore.delete(oldestKey);
  }
}

export async function checkSubmissionRateLimit(
  ip: string,
  namespace: 'contact' | 'collaboration' = 'contact'
): Promise<{
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}> {
  const key = `rate:${namespace}:${hashIp(ip)}`;
  const kvUrl = process.env.KV_REST_API_URL;
  const kvToken = process.env.KV_REST_API_TOKEN;

  // Use Vercel KV REST API in production when configured
  if (kvUrl && kvToken) {
    try {
      const incrRes = await fetch(`${kvUrl}/incr/${encodeURIComponent(key)}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${kvToken}` },
        cache: 'no-store',
        signal: AbortSignal.timeout(1500),
      });
      if (incrRes.ok) {
        const data = (await incrRes.json()) as { result: number };
        const count = Number(data.result || 1);
        if (count === 1) {
          await fetch(
            `${kvUrl}/expire/${encodeURIComponent(key)}/${WINDOW_SECONDS}`,
            {
              method: 'POST',
              headers: { Authorization: `Bearer ${kvToken}` },
              cache: 'no-store',
              signal: AbortSignal.timeout(1500),
            }
          );
        }
        const allowed = count <= MAX_REQUESTS;
        return {
          allowed,
          remaining: Math.max(0, MAX_REQUESTS - count),
          retryAfterSeconds: allowed ? 0 : WINDOW_SECONDS,
        };
      }
    } catch {
      // Fall back gracefully to in-memory limiter if KV temporarily unreachable
    }
  }

  const now = Date.now();
  pruneMemoryStore(now);
  const existing = memoryStore.get(key);
  if (!existing || existing.resetAt <= now) {
    memoryStore.set(key, { count: 1, resetAt: now + WINDOW_SECONDS * 1000 });
    return { allowed: true, remaining: MAX_REQUESTS - 1, retryAfterSeconds: 0 };
  }

  existing.count += 1;
  memoryStore.set(key, existing);
  const allowed = existing.count <= MAX_REQUESTS;
  const retryAfterSeconds = allowed
    ? 0
    : Math.max(1, Math.ceil((existing.resetAt - now) / 1000));

  return {
    allowed,
    remaining: Math.max(0, MAX_REQUESTS - existing.count),
    retryAfterSeconds,
  };
}
