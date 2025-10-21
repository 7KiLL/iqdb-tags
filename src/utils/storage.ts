/**
 * LocalStorage utility functions
 */

/**
 * Checks if a localStorage item exists, and sets it if not
 * @param key - The storage key
 * @param defaultValue - The default value to set
 */
export function checkStorage(key: string, defaultValue: string): void {
  if (!localStorage.getItem(key)) {
    localStorage.setItem(key, defaultValue);
  }
}

/**
 * Gets a value from localStorage with a default fallback
 * @param key - The storage key
 * @param defaultValue - The default value if key doesn't exist
 * @returns The stored value or default
 */
export function getStorageValue(key: string, defaultValue: string): string {
  return localStorage.getItem(key) ?? defaultValue;
}

/**
 * Gets a boolean value from localStorage
 * @param key - The storage key
 * @param defaultValue - The default value if key doesn't exist
 * @returns The boolean value
 */
export function getStorageBool(key: string, defaultValue: boolean = true): boolean {
  const value = localStorage.getItem(key);
  if (value === null) return defaultValue;
  return value !== 'false';
}

/**
 * Sets a value in localStorage
 * @param key - The storage key
 * @param value - The value to store
 */
export function setStorageValue(key: string, value: string | boolean): void {
  localStorage.setItem(key, String(value));
}
