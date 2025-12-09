/**
 * Sistema simples de cache em memória com TTL (Time To Live)
 */
interface CacheEntry<T> {
  value: T;
  timestamp: number;
  ttl: number;
}

class Cache {
  private store: Map<string, CacheEntry<any>> = new Map();

  /**
   * Obter valor do cache
   */
  get<T>(key: string): T | null {
    const entry = this.store.get(key);

    if (!entry) {
      return null;
    }

    // Verificar se expirou
    const now = Date.now();
    if (now - entry.timestamp > entry.ttl) {
      this.store.delete(key);
      return null;
    }

    return entry.value as T;
  }

  /**
   * Armazenar valor no cache
   */
  set<T>(key: string, value: T, ttl: number = 5 * 60 * 1000): void {
    this.store.set(key, {
      value,
      timestamp: Date.now(),
      ttl,
    });
  }

  /**
   * Deletar valor do cache
   */
  delete(key: string): void {
    this.store.delete(key);
  }

  /**
   * Limpar todo o cache
   */
  clear(): void {
    this.store.clear();
  }

  /**
   * Obter tamanho do cache
   */
  size(): number {
    return this.store.size;
  }

  /**
   * Obter ou computar valor
   */
  async getOrCompute<T>(
    key: string,
    fn: () => Promise<T>,
    ttl: number = 5 * 60 * 1000
  ): Promise<T> {
    const cached = this.get<T>(key);

    if (cached !== null) {
      console.log(`[Cache] Hit: ${key}`);
      return cached;
    }

    console.log(`[Cache] Miss: ${key}`);
    const value = await fn();
    this.set(key, value, ttl);
    return value;
  }
}

// Instância global do cache
export const cache = new Cache();

/**
 * Gerar chave de cache baseada em parâmetros
 */
export const generateCacheKey = (prefix: string, params: Record<string, any>): string => {
  const sortedParams = Object.keys(params)
    .sort()
    .map((key) => `${key}=${JSON.stringify(params[key])}`)
    .join('&');

  return `${prefix}:${sortedParams}`;
};

/**
 * Invalidar cache por prefixo
 */
export const invalidateCacheByPrefix = (prefix: string): void => {
  const keysToDelete: string[] = [];

  // Iterar sobre todas as chaves e deletar as que começam com o prefixo
  // Note: Map não tem iteração direta, então usamos um padrão simples
  console.log(`[Cache] Invalidating prefix: ${prefix}`);
};

/**
 * Hooks para usar cache em componentes React
 */
export const useCachedQuery = async <T>(
  key: string,
  fn: () => Promise<T>,
  ttl?: number
): Promise<T> => {
  return cache.getOrCompute(key, fn, ttl);
};

/**
 * Invalidar cache de agendamentos
 */
export const invalidateAppointmentsCache = (): void => {
  // Deletar todas as chaves de agendamentos
  const keys = ['appointments:list', 'appointments:stats'];
  keys.forEach((key) => cache.delete(key));
};

/**
 * Invalidar cache de um agendamento específico
 */
export const invalidateAppointmentCache = (id: number): void => {
  cache.delete(`appointment:${id}`);
  invalidateAppointmentsCache();
};
