/**
 * Modern clipboard utility using the Clipboard API
 */

/**
 * Copies text to clipboard using the modern Clipboard API
 * @param text - The text to copy
 * @returns Promise that resolves when copy is successful
 */
export async function copyToClipboard(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
  } catch (err) {
    // Fallback for older browsers
    fallbackCopyToClipboard(text);
  }
}

/**
 * Fallback clipboard copy for older browsers
 * @param text - The text to copy
 */
function fallbackCopyToClipboard(text: string): void {
  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.style.position = 'fixed';
  textArea.style.left = '-999999px';
  textArea.style.top = '-999999px';
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();

  try {
    document.execCommand('copy');
  } catch (err) {
    console.error('Failed to copy text: ', err);
  }

  document.body.removeChild(textArea);
}

/**
 * Initialize clipboard functionality for buttons with data-clipboard-text attribute
 */
export function initClipboard(): void {
  document.addEventListener('click', async (event) => {
    const target = event.target as HTMLElement;
    if (target.matches('.btn[data-clipboard-text]')) {
      const text = target.getAttribute('data-clipboard-text');
      if (text) {
        await copyToClipboard(text);
        // Optional: show visual feedback
        showCopyFeedback(target);
      }
    }
  });
}

/**
 * Shows visual feedback when text is copied
 * @param element - The button element that was clicked
 */
function showCopyFeedback(element: HTMLElement): void {
  const originalText = element.textContent;
  element.textContent = 'Copied!';
  element.style.opacity = '0.7';

  setTimeout(() => {
    element.textContent = originalText;
    element.style.opacity = '1';
  }, 1000);
}
