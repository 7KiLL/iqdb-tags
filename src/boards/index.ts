/**
 * Board registry - exports all board adapters
 */

import { Konachan } from './Konachan';
import { Yandere } from './Yandere';
import { Danbooru } from './Danbooru';
import { Gelbooru } from './Gelbooru';
import { ShuuShuu } from './ShuuShuu';
import { Sankaku } from './Sankaku';
import { AnimePictures } from './AnimePictures';
import { MangaDrawing } from './MangaDrawing';
import { Zerochan } from './Zerochan';
import type { BoardConfig, BoardName } from '../types';

/**
 * Map of board names to their implementations
 */
const boardRegistry = new Map<BoardName, () => BoardConfig>([
  ['konachan', () => new Konachan()],
  ['yandere', () => new Yandere()],
  ['danbooru', () => new Danbooru()],
  ['gelbooru', () => new Gelbooru()],
  ['shuushuu', () => new ShuuShuu()],
  ['sankaku', () => new Sankaku()],
  ['anime-pictures', () => new AnimePictures()],
  ['manga-drawing', () => new MangaDrawing()],
  ['zerochan', () => new Zerochan()]
]);

/**
 * Detects which board the current page belongs to based on URL
 * @returns The board name or null if not detected
 */
export function detectBoard(): BoardName | null {
  const url = window.location.href;

  if (/konachan/i.test(url)) return 'konachan';
  if (/yande/i.test(url)) return 'yandere';
  if (/danbooru/i.test(url)) return 'danbooru';
  if (/gelbooru/i.test(url)) return 'gelbooru';
  if (/shuushuu/i.test(url)) return 'shuushuu';
  if (/sankaku/i.test(url)) return 'sankaku';
  if (/anime-pictures/i.test(url)) return 'anime-pictures';
  if (/manga-drawing/i.test(url)) return 'manga-drawing';
  if (/zerochan/i.test(url)) return 'zerochan';

  return null;
}

/**
 * Gets a board instance by name
 * @param boardName - The name of the board
 * @returns The board instance or null if not found
 */
export function getBoard(boardName: BoardName): BoardConfig | null {
  const factory = boardRegistry.get(boardName);
  return factory ? factory() : null;
}

/**
 * Gets all available board names
 * @returns Array of board names
 */
export function getAllBoardNames(): BoardName[] {
  return Array.from(boardRegistry.keys());
}
