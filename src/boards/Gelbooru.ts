/**
 * Gelbooru board adapter
 */

import { BaseBoard } from './BaseBoard';
import type { TagSelectors } from '../types';
import { querySelector } from '../utils/dom';

export class Gelbooru extends BaseBoard {
  name = 'gelbooru';
  status: 'beta' = 'beta';
  selectors: TagSelectors = {
    copyright: '#tag-sidebar > li.tag-type-copyright > a:nth-child(2)',
    artist: '#tag-sidebar > li.tag-type-artist > a:nth-child(2)',
    characters: '#tag-sidebar > li.tag-type-character > a:nth-child(2)'
  };
  images = ['ul > li > a[style="font-weight: bold;"]'];

  render(): void {
    const settings = `<strong class="${this.name}" id="sett">Settings</strong><br>`;
    const chars = this.createInput('checkbox', '_chars', 'Characters?', 'char');
    const artist = this.createInput('checkbox', '_artist', 'Artist?', 'artist');
    const postfix = this.createInput('text', '_postfix', 'Append after tag', 'postfix');
    const divider = this.createInput('text', '_divider', 'Separator', 'divider');

    const imageUrl = this.getImage() ?? '';
    const btnTags = this.createButton('_tags', 'Tags', this.getTags());
    const btnImage = this.createButton('_image', 'Image', imageUrl);
    const btnSearch = this.createSearchButton(imageUrl);

    const parent = querySelector('div.sidebar2.sidebar4 > center > div');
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
