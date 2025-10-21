/**
 * Tag extraction and formatting utilities
 */

import { clearHash } from './string';
import { getStorageBool, getStorageValue } from './storage';
import { querySelectorAll, unique } from './dom';
import type { TagSelectors } from '../types';

/**
 * Extracts tags from the page based on board selectors
 * @param selectors - The tag selectors for the current board
 * @param element - The element to search within (defaults to document)
 * @param boardName - The name of the current board
 * @returns Formatted hashtag string
 */
export function getTags(
  selectors: TagSelectors,
  element: Document | Element = document,
  boardName?: string
): string {
  const tagsArray: string[] = [];

  // Get copyright tags
  const copyrightTags = querySelectorAll(selectors.copyright, element);
  if (copyrightTags.length === 0) {
    tagsArray.push('original');
  } else {
    for (const el of copyrightTags) {
      if (boardName === 'zerochan') {
        // Special handling for Zerochan
        if (/Game|Series/.test(el.parentElement?.innerHTML ?? '')) {
          tagsArray.push(el.textContent?.trim() ?? '');
        }
      } else {
        tagsArray.push(el.textContent?.trim() ?? '');
      }
    }

    // If Zerochan didn't find any tags, add "original"
    if (boardName === 'zerochan' && tagsArray.length === 0) {
      tagsArray.push('original');
    }
  }

  // Get character tags if enabled
  if (getStorageBool('char', true)) {
    const characterTags = querySelectorAll(selectors.characters, element);
    for (const el of characterTags) {
      if (boardName === 'zerochan') {
        if (/Character/.test(el.parentElement?.innerHTML ?? '')) {
          tagsArray.push(el.textContent?.trim() ?? '');
        }
      } else {
        tagsArray.push(el.textContent?.trim() ?? '');
      }
    }
  }

  // Get artist tags if enabled
  if (getStorageBool('artist', true)) {
    const artistTags = querySelectorAll(selectors.artist, element);
    for (const el of artistTags) {
      if (boardName === 'zerochan') {
        if (/Mangaka/.test(el.parentElement?.innerHTML ?? '')) {
          tagsArray.push(el.textContent?.trim() ?? '');
        }
      } else {
        tagsArray.push(el.textContent?.trim() ?? '');
      }
    }
  }

  // Remove duplicates and format as hashtags
  const uniqueTags = unique(tagsArray.filter(tag => tag.length > 0));
  const postfix = getStorageValue('postfix', '');
  const divider = getStorageValue('divider', ' | ');

  const hashTags = uniqueTags.map(name => clearHash(name) + postfix);
  return hashTags.join(divider);
}

/**
 * Extracts the image URL from the page
 * @param imageSelectors - Array of selectors to try for finding the image
 * @param element - The element to search within (defaults to document)
 * @param fallback - Fallback selector if primary selectors fail
 * @returns The image URL or undefined
 */
export function getImage(
  imageSelectors: string[],
  element: Document | Element = document,
  fallback: string = '#image'
): string | undefined {
  let link: string | undefined;

  // Try fallback first
  try {
    const fallbackElement = element.querySelector(fallback);
    if (fallbackElement && 'src' in fallbackElement) {
      link = (fallbackElement as HTMLImageElement).src;
    }
  } catch (e) {
    // Fallback failed, continue to try other selectors
  }

  // Try each selector in order
  for (const selector of imageSelectors) {
    const img = element.querySelector(selector);
    if (img) {
      if ('href' in img && typeof img.href === 'string') {
        link = img.href;
      } else if ('src' in img && typeof img.src === 'string') {
        link = img.src;
      }
    }
  }

  return link;
}
