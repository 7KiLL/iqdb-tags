/**
 * Settings UI and management
 */

import { getStorageValue, setStorageValue, getStorageBool } from '../utils/storage';

/**
 * Loads settings from localStorage and sets up event listeners
 * @param selector - Element selector or element itself
 * @param onUpdate - Callback function when setting is updated
 */
export function loadSettings(
  selector: string | HTMLInputElement,
  onUpdate?: () => void
): void {
  const input = typeof selector === 'string'
    ? document.querySelector<HTMLInputElement>(selector)
    : selector;

  if (!input) return;

  const dataStore = input.getAttribute('data-store');
  if (!dataStore) return;

  if (input.type === 'checkbox') {
    input.checked = getStorageBool(dataStore, true);

    input.addEventListener('click', () => {
      setStorageValue(dataStore, input.checked);
      onUpdate?.();
    });
  } else if (input.type === 'text') {
    const storedValue = getStorageValue(dataStore, '');
    if (storedValue) {
      input.value = storedValue;
    }

    input.addEventListener('input', () => {
      setStorageValue(dataStore, input.value);
      onUpdate?.();
    });
  }
}

/**
 * Initialize all settings inputs
 * @param onUpdate - Callback function when any setting is updated
 */
export function initSettings(onUpdate?: () => void): void {
  loadSettings('#_chars', onUpdate);
  loadSettings('#_artist', onUpdate);
  loadSettings('#_postfix', onUpdate);
  loadSettings('#_divider', onUpdate);
}
