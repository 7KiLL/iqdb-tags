/**
 * Type definitions for IQDB Tags application
 */

export interface TagSelectors {
  copyright: string;
  artist: string;
  characters: string;
}

export interface BoardConfig {
  name: string;
  status: 'alpha' | 'beta' | 'stable';
  selectors: TagSelectors;
  images: string[];
  render: () => void;
  updateTags: () => void;
}

export interface Settings {
  includeCharacters: boolean;
  includeArtist: boolean;
  postfix: string;
  divider: string;
}

export interface IQDBUtils {
  loadSettings: (selector: string | HTMLElement) => void;
  searchRequest: (className: string) => void;
  unique: <T>(arr: T[]) => T[];
  checkStorage: (param: string, value: string) => void;
  createInput: (type: string, id: string, text: string, data: string) => string;
  createButton: (id: string, text: string, method: string, additionalClass?: string) => string;
  createSearchButton: (imageUrl: string) => string;
  getTags: (element?: Document | Element) => string;
  getImage: (element?: Document | Element, fallback?: string) => string | undefined;
}

export type BoardName =
  | 'konachan'
  | 'yandere'
  | 'danbooru'
  | 'gelbooru'
  | 'shuushuu'
  | 'sankaku'
  | 'anime-pictures'
  | 'manga-drawing'
  | 'zerochan';
