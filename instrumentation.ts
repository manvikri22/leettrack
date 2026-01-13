/**
 * Next.js Instrumentation Hook
 * This runs before any other code, making it perfect for polyfills
 */

// Polyfill localStorage immediately at module level
if (typeof window === 'undefined' && typeof globalThis !== 'undefined') {
  const storage: Record<string, string> = {};
  
  // @ts-ignore - Adding localStorage to globalThis
  globalThis.localStorage = {
    getItem: (key: string): string | null => {
      return storage[key] || null;
    },
    setItem: (key: string, value: string): void => {
      storage[key] = String(value);
    },
    removeItem: (key: string): void => {
      delete storage[key];
    },
    clear: (): void => {
      Object.keys(storage).forEach(key => delete storage[key]);
    },
    key: (index: number): string | null => {
      const keys = Object.keys(storage);
      return keys[index] || null;
    },
    get length(): number {
      return Object.keys(storage).length;
    },
  };
}

export async function register() {
  console.log('[Instrumentation] Hook registered, localStorage should be polyfilled');
}

