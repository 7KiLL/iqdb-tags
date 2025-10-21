/**
 * UI component builders
 */

/**
 * Creates an input element HTML string
 * @param type - Input type (checkbox, text, etc.)
 * @param id - Element ID
 * @param label - Label text
 * @param dataStore - Data attribute for localStorage key
 * @param boardName - Board name for class naming
 * @returns HTML string
 */
export function createInput(
  type: string,
  id: string,
  label: string,
  dataStore: string,
  boardName: string
): string {
  const className = type === 'checkbox' ? `${boardName} check` : boardName;

  return `
    <li class="${className}">
      <label class="${boardName}" for="${id}">${label}</label>
      <input class="${boardName}" type="${type}" data-store="${dataStore}" id="${id}">
    </li>
  `;
}

/**
 * Creates a button element HTML string
 * @param id - Button ID
 * @param text - Button text
 * @param clipboardText - Text to copy to clipboard
 * @param boardName - Board name for class naming
 * @param additionalClass - Additional CSS classes
 * @returns HTML string
 */
export function createButton(
  id: string,
  text: string,
  clipboardText: string,
  boardName: string,
  additionalClass: string = ''
): string {
  return `
    <button
      class="btn ${boardName}${additionalClass}"
      id="${id}"
      data-clipboard-text="${clipboardText}">
      ${text}
    </button>
  `;
}

/**
 * Creates an IQDB search button HTML string
 * @param imageUrl - URL of the image to search
 * @param boardName - Board name for class naming
 * @returns HTML string
 */
export function createSearchButton(imageUrl: string, boardName: string): string {
  return `
    <button
      data-img="${imageUrl}"
      class="btn iqdb-search ${boardName}">
      iqdb
    </button>
  `;
}
