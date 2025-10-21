/**
 * IQDB search utility
 */

/**
 * Opens IQDB search in a new tab with the given image URL
 * @param imageUrl - The URL of the image to search
 */
export function searchInIQDB(imageUrl: string): void {
  const searchUrl = `http://iqdb.org?url=${encodeURIComponent(imageUrl)}`;
  window.open(searchUrl, '_blank');
}

/**
 * Initialize IQDB search button handlers
 * @param className - The class name of search buttons
 */
export function initIQDBSearch(className: string): void {
  document.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;
    if (target.matches(`.${className}`)) {
      const imageUrl = target.getAttribute('data-img');
      if (imageUrl) {
        searchInIQDB(imageUrl);
      }
    }
  });
}
