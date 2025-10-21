/**
 * Danbooru board adapter
 */

import { BaseBoard } from './BaseBoard';
import type { TagSelectors } from '../types';
import { querySelector } from '../utils/dom';

export class Danbooru extends BaseBoard {
  name = 'danbooru';
  status: 'beta' = 'beta';
  selectors: TagSelectors = {
    copyright: '.category-3 > .search-tag',
    artist: '.category-1 > .search-tag',
    characters: '.category-4 > .search-tag'
  };
  images = [
    '#post-information > ul > li > a[href$=".jpg"]:first-child',
    '#post-information > ul > li > a[href$=".jpeg"]:first-child',
    '#post-information > ul > li > a[href$=".png"]:first-child'
  ];

  render(): void {
    const settings = '<strong id="sett">Settings</strong><br>';
    const chars = this.createInput('checkbox', '_chars', 'Characters?', 'char');
    const artist = this.createInput('checkbox', '_artist', 'Artist?', 'artist');
    const postfix = this.createInput('text', '_postfix', 'Append after tag', 'postfix');
    const divider = this.createInput('text', '_divider', 'Separator', 'divider');

    const imageUrl = this.getImage() ?? '';
    const btnTags = this.createButton('_tags', 'Tags', this.getTags());
    const btnImage = this.createButton('_image', 'Image', imageUrl);
    const btnSearch = this.createSearchButton(imageUrl);

    const parent = querySelector('#tag-list');
    if (parent) {
      parent.insertAdjacentHTML(
        'afterbegin',
        `${btnTags}${btnImage}${btnSearch}<hr>
        ${settings}
        <ul class="${this.name}">
          ${postfix}${divider}${chars}${artist}
        </ul><br>`
      );
    }
  }
}
