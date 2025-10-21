/**
 * DOM utility functions
 */

/**
 * Gets unique values from an array
 * @param arr - The array to filter
 * @returns Array with unique values
 */
export function unique<T>(arr: T[]): T[] {
  return Array.from(new Set(arr));
}

/**
 * Safely query selector with type assertion
 * @param selector - The CSS selector
 * @param parent - The parent element (defaults to document)
 * @returns The found element or null
 */
export function querySelector<T extends Element = Element>(
  selector: string,
  parent: Document | Element = document
): T | null {
  return parent.querySelector<T>(selector);
}

/**
 * Safely query all selectors
 * @param selector - The CSS selector
 * @param parent - The parent element (defaults to document)
 * @returns Array of found elements
 */
export function querySelectorAll<T extends Element = Element>(
  selector: string,
  parent: Document | Element = document
): T[] {
  return Array.from(parent.querySelectorAll<T>(selector));
}
