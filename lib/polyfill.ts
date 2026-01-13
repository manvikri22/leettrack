/**
 * Polyfill localStorage for SSR environments
 * This prevents errors when code tries to access localStorage during server-side rendering
 */

if (typeof global !== 'undefined' && typeof global.localStorage === 'undefined') {
  // Create a mock localStorage that implements the Storage interface
  const storage: Record<string, string> = {};
  
  // @ts-ignore
  global.localStorage = {
    getItem: (key: string): string | null => {
      return storage[key] || null;
    },
    setItem: (key: string, value: string): void => {
      storage[key] = value;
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

