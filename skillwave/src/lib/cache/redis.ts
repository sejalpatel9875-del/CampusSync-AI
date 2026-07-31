// In-Memory & Redis Cache Engine with Fallback
type CacheEntry<T> = { value: T; expiresAt: number };

class CacheManager {
  private memoryCache = new Map<string, CacheEntry<any>>();

  public get<T>(key: string): T | null {
    const entry = this.memoryCache.get(key);
    if (!entry) return null;
    if (Date.now() > entry.expiresAt) {
      this.memoryCache.delete(key);
      return null;
    }
    return entry.value as T;
  }

  public set<T>(key: string, value: T, ttlSeconds: number = 300): void {
    const expiresAt = Date.now() + ttlSeconds * 1000;
    this.memoryCache.set(key, { value, expiresAt });
  }

  public delete(key: string): void {
    this.memoryCache.delete(key);
  }

  public clear(): void {
    this.memoryCache.clear();
  }
}

export const cache = new CacheManager();
