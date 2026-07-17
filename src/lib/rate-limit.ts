/**
 * Simple in-memory rate limiter for server-side use.
 * For production, replace with Upstash or Redis-backed solution.
 */

const requests = new Map<string, { count: number; resetTime: number }>()

/**
 * Check if a request from the given identifier should be rate-limited.
 * @param identifier - Unique key (e.g., IP address)
 * @param maxRequests - Max requests allowed in the window
 * @param windowMs - Time window in milliseconds
 * @returns true if the request is allowed, false if rate-limited
 */
export function rateLimit(
  identifier: string,
  maxRequests: number = 5,
  windowMs: number = 60_000
): { success: boolean; remaining: number } {
  const now = Date.now()
  const record = requests.get(identifier)

  // Clean up expired entries periodically
  if (requests.size > 10_000) {
    for (const [key, val] of requests) {
      if (now > val.resetTime) requests.delete(key)
    }
  }

  if (!record || now > record.resetTime) {
    requests.set(identifier, { count: 1, resetTime: now + windowMs })
    return { success: true, remaining: maxRequests - 1 }
  }

  if (record.count >= maxRequests) {
    return { success: false, remaining: 0 }
  }

  record.count++
  return { success: true, remaining: maxRequests - record.count }
}
