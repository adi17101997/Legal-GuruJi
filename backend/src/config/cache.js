const env = require('./env');

/**
 * Dual-mode Cache Service:
 * Uses Redis (via ioredis) when REDIS_URL is configured and available,
 * and falls back gracefully to an in-memory TTL cache for local development.
 */
class CacheService {
  constructor() {
    this.memoryStore = new Map();
    this.redisClient = null;

    if (env.REDIS_URL) {
      try {
        // Optional peer dependency: only required when REDIS_URL is set
        const Redis = require('ioredis');
        this.redisClient = new Redis(env.REDIS_URL, {
          maxRetriesPerRequest: 2,
          lazyConnect: true,
        });
        this.redisClient.on('error', () => {
          // Silently fall back to memory cache if Redis is unreachable
          this.redisClient = null;
        });
      } catch {
        this.redisClient = null;
      }
    }
  }

  async get(key) {
    if (this.redisClient) {
      try {
        const val = await this.redisClient.get(key);
        return val ? JSON.parse(val) : null;
      } catch {
        // fallback to memory
      }
    }

    const entry = this.memoryStore.get(key);
    if (!entry) return null;
    if (Date.now() > entry.expiresAt) {
      this.memoryStore.delete(key);
      return null;
    }
    return entry.value;
  }

  async set(key, value, ttlSeconds = 300) {
    if (this.redisClient) {
      try {
        await this.redisClient.set(key, JSON.stringify(value), 'EX', ttlSeconds);
        return;
      } catch {
        // fallback to memory
      }
    }

    this.memoryStore.set(key, {
      value,
      expiresAt: Date.now() + ttlSeconds * 1000,
    });
  }

  async invalidatePrefix(prefix) {
    if (this.redisClient) {
      try {
        const keys = await this.redisClient.keys(`${prefix}*`);
        if (keys.length) await this.redisClient.del(...keys);
      } catch {
        // ignore
      }
    }

    for (const key of this.memoryStore.keys()) {
      if (key.startsWith(prefix)) {
        this.memoryStore.delete(key);
      }
    }
  }
}

module.exports = new CacheService();
