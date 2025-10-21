/**
 * String utility functions for tag cleaning and formatting
 */

/**
 * Cleans a string to create a valid hashtag
 * @param str - The string to clean
 * @returns The cleaned hashtag string
 */
export function clearHash(str: string): string {
  const clean = str
    .replace(/ /g, '_')
    .replace(/(\(|{|\[).+(\]|}|\))/, '')
    .replace(/(!|\?)/g, '')
    .replace(/:/g, '_')
    .replace(/@/g, 'a')
    .replace(/\//g, '_')
    .replace(/\.+/, '')
    .replace(/\(\w+.../, '')
    .replace(/(^_+|_+$)/, '');

  return '#' + clean;
}
