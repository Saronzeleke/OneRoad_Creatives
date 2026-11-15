import Redis from 'ioredis';

/**
 * Redis-based rate limiter for persistent rate limiting across server restarts
 * Falls back to in-memory rate limiting if Redis is not configured
 */

let redisClient: Redis | null = null;
let useRedis = false;

// In-memory fallback (same as before)
const rateLimitStore = new Map<string, number[]>();

/**
 * Initialize Redis connection if REDIS_URL is configured
 */
function initializeRedis() {
  if (useRedis || redisClient) return;

  const redisUrl = process.env.REDIS_URL;
  if (!redisUrl) {
    console.warn('[RATE_LIMIT] REDIS_URL not set. Using in-memory rate limiting (not suitable for production with multiple servers)');
    return;
  }

  try {
    redisClient = new Redis(redisUrl, {
      maxRetriesPerRequest: null,
      enableReadyCheck: false,
      retryStrategy: (times) => {
        const delay = Math.min(times * 50, 2000);
        return delay;
      },
    });

    redisClient.on('error', (err) => {
      console.error('[RATE_LIMIT] Redis connection error:', err.message);
      // Fall back to in-memory
      useRedis = false;
    });

    redisClient.on('connect', () => {
      console.log('[RATE_LIMIT] ✓ Redis rate limiter connected');
      useRedis = true;
    });
  } catch (error) {
    console.warn('[RATE_LIMIT] Failed to initialize Redis:', error instanceof Error ? error.message : String(error));
  }
}

/**
 * Check rate limit using Redis or in-memory fallback
 * Returns true if request is allowed, false if rate limit exceeded
 */
export async function checkRateLimitAsync(
  identifier: string,
  maxRequests: number = 5,
  windowMs: number = 3600000 // 1 hour
): Promise<boolean> {
  // Initialize Redis on first call
  if (!redisClient && !useRedis && process.env.REDIS_URL) {
    initializeRedis();
  }

  try {
    if (useRedis && redisClient) {
      // Use Redis for rate limiting
      const key = `rate-limit:${identifier}`;
      const now = Date.now();
      const windowStart = now - windowMs;

      // Remove old entries outside the window
      await redisClient.zremrangebyscore(key, 0, windowStart);

      // Get current count within the window
      const current = await redisClient.zcard(key);

      if (current >= maxRequests) {
        return false;
      }

      // Add current timestamp
      await redisClient.zadd(key, now, `${now}-${Math.random()}`);

      // Set expiration
      await redisClient.expire(key, Math.ceil(windowMs / 1000));

      return true;
    }
  } catch (error) {
    console.error('[RATE_LIMIT] Redis operation failed:', error instanceof Error ? error.message : String(error));
    // Fall through to in-memory
  }

  // Fallback to in-memory rate limiting
  return checkRateLimitSync(identifier, maxRequests, windowMs);
}

/**
 * Synchronous version for backward compatibility
 * Uses in-memory storage only
 */
export function checkRateLimitSync(
  identifier: string,
  maxRequests: number = 5,
  windowMs: number = 3600000
): boolean {
  const now = Date.now();
  const key = identifier;

  if (!rateLimitStore.has(key)) {
    rateLimitStore.set(key, [now]);
    return true;
  }

  const timestamps = rateLimitStore.get(key) || [];
  const recentTimestamps = timestamps.filter((ts) => now - ts < windowMs);

  if (recentTimestamps.length >= maxRequests) {
    return false;
  }

  recentTimestamps.push(now);
  rateLimitStore.set(key, recentTimestamps);
  return true;
}

/**
 * Cleanup in-memory rate limit store periodically
 */
if (typeof window === 'undefined') {
  setInterval(() => {
    const now = Date.now();
    const oneHourMs = 3600000;

    for (const [key, timestamps] of rateLimitStore.entries()) {
      const valid = timestamps.filter((ts) => now - ts < oneHourMs);
      if (valid.length === 0) {
        rateLimitStore.delete(key);
      } else {
        rateLimitStore.set(key, valid);
      }
    }
  }, 3600000); // Run every hour
}

/**
 * Close Redis connection gracefully
 */
export async function closeRedisConnection() {
  if (redisClient) {
    await redisClient.quit();
    redisClient = null;
    useRedis = false;
  }
}
