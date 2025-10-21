/**
 * Base class for board adapters
 */

import type { BoardConfig, TagSelectors } from '../types';
import { getTags, getImage } from '../utils/tags';
import { createInput, createButton, createSearchButton } from '../ui/components';
import { querySelector } from '../utils/dom';

export abstract class BaseBoard implements BoardConfig {
  abstract name: string;
  abstract status: 'alpha' | 'beta' | 'stable';
  abstract selectors: TagSelectors;
  abstract images: string[];

  /**
   * Gets the formatted tags for this board
   * @param element - Optional element to search within
   * @returns Formatted tag string
   */
  getTags(element?: Document | Element): string {
    return getTags(this.selectors, element, this.name);
  }

  /**
   * Gets the image URL for this board
   * @param element - Optional element to search within
   * @param fallback - Fallback selector
   * @returns Image URL
   */
  getImage(element?: Document | Element, fallback?: string): string | undefined {
    return getImage(this.images, element, fallback);
  }

  /**
   * Creates input HTML
   */
  createInput(type: string, id: string, text: string, data: string): string {
    return createInput(type, id, text, data, this.name);
  }

  /**
   * Creates button HTML
   */
  createButton(id: string, text: string, clipboardText: string, additionalClass?: string): string {
    return createButton(id, text, clipboardText, this.name, additionalClass);
  }

  /**
   * Creates search button HTML
   */
  createSearchButton(imageUrl: string): string {
    return createSearchButton(imageUrl, this.name);
  }

  /**
   * Updates the tags on the tag button
   */
  updateTags(): void {
    const tagButton = querySelector<HTMLButtonElement>('#_tags');
    if (tagButton) {
      tagButton.setAttribute('data-clipboard-text', this.getTags());
    }
  }

  /**
   * Renders the UI for this board - must be implemented by subclasses
   */
  abstract render(): void;
}
