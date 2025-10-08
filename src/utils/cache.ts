/*
  simple in memory store to cache results.
  Note: In production we can use a more sophisticated cache like redis
  or some strategy that can implement some form of LRU cache with say a max size of somethinf like 1000.
  This way we are constantly removng old values and replacing with new ones thus creating a bounded cache
  to avoid running into memory issues.
 */
const cache = new Map<string, unknown>();

export function getCacheKey(h: number, s: number, l: number): string {
  return `${h}-${s}-${l}`;
}

export function getFromCache<T>(key: string): T | undefined {
  return cache.get(key) as T | undefined;
}

export function setInCache<T>(key: string, value: T): void {
  cache.set(key, value);
}

export function hasInCache(key: string): boolean {
  return cache.has(key);
}

export function clearCache(): void {
  cache.clear();
}

export function getCacheSize(): number {
  return cache.size;
}
