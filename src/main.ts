/**
 * Main entry point for IQDB Tags application
 */

import './styles/main.scss';
import { checkStorage } from './utils/storage';
import { initClipboard } from './utils/clipboard';
import { initIQDBSearch } from './utils/iqdb';
import { initSettings } from './ui/settings';
import { detectBoard, getBoard, getAllBoardNames } from './boards';
import type { BoardConfig } from './types';

let currentBoard: BoardConfig | null = null;

/**
 * Initialize storage defaults
 */
function initStorage(): void {
  checkStorage('divider', ' | ');
  checkStorage('postfix', '');
  checkStorage('char', 'true');
  checkStorage('artist', 'true');
}

/**
 * Initialize the application for a specific board
 */
function initBoard(boardName: string): void {
  console.log('Initializing board:', boardName);

  currentBoard = getBoard(boardName as any);
  if (!currentBoard) {
    console.error('Board not found:', boardName);
    return;
  }

  console.log(`Core "${currentBoard.name}" is running. Status: ${currentBoard.status}`);

  // Render the board UI
  currentBoard.render();

  // Initialize settings with update callback
  initSettings(() => {
    if (currentBoard) {
      currentBoard.updateTags();
    }
  });

  // Initialize IQDB search
  initIQDBSearch('iqdb-search');

  // Initialize clipboard functionality
  initClipboard();
}

/**
 * Development mode: Set up board selector
 */
function initDevMode(): void {
  console.log('Running in development mode');

  const boardSelector = document.querySelector('#board-selector');
  const content = document.querySelector('#content');

  if (!boardSelector || !content) return;

  boardSelector.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;
    if (target.tagName === 'BUTTON') {
      const boardName = target.getAttribute('data-board');
      if (boardName) {
        // Clear previous content
        content.innerHTML = `<h2>Testing ${boardName}</h2>
          <div class="test-board-container">
            <p>Board-specific UI will be rendered below:</p>
            <div id="board-ui"></div>
          </div>`;

        // For development, we'll create a mock container for each board
        const mockContainer = createMockContainer(boardName);
        const boardUi = content.querySelector('#board-ui');
        if (boardUi) {
          boardUi.innerHTML = mockContainer;
        }

        // Initialize the board
        initBoard(boardName);
      }
    }
  });
}

/**
 * Creates a mock container for testing boards in development
 */
function createMockContainer(boardName: string): string {
  // This creates appropriate containers based on each board's expected DOM structure
  const containers: Record<string, string> = {
    'konachan': '<div class="sidebar"></div>',
    'yandere': '<div class="sidebar"></div>',
    'danbooru': '<div id="tag-list"></div>',
    'gelbooru': '<div class="sidebar2 sidebar4"><center><div></div></center></div>',
    'shuushuu': '<div id="sidebar"></div><div class="image_thread"><div class="meta"></div></div>',
    'sankaku': '<div id="search-form"></div>',
    'anime-pictures': '<div class="sidebar_block"></div>',
    'manga-drawing': '<div id="block-panels_mini-node_info_block_pane"></div>',
    'zerochan': '<div id="rectangle"></div>'
  };

  return containers[boardName] || '<div>No mock container defined</div>';
}

/**
 * Main initialization
 */
function init(): void {
  console.log('IQDB Tags script has been started');

  // Initialize storage
  initStorage();

  // Check if we're in development mode (index.html present)
  if (document.querySelector('#board-selector')) {
    initDevMode();
  } else {
    // Production mode: auto-detect board
    const boardName = detectBoard();
    if (boardName) {
      initBoard(boardName);
    } else {
      console.log('No supported board detected');
    }
  }
}

// Start the application when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Export for potential external use
export { initBoard, getAllBoardNames };
