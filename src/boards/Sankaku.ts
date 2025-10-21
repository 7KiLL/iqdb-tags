/**
 * Sankaku board adapter
 */

import { BaseBoard } from './BaseBoard';
import type { TagSelectors } from '../types';
import { querySelector } from '../utils/dom';

export class Sankaku extends BaseBoard {
  name = 'sankaku';
  status: 'beta' = 'beta';
  selectors: TagSelectors = {
    copyright: '#tag-sidebar > li.tag-type-copyright > a:nth-child(1)',
    artist: '#tag-sidebar > li.tag-type-artist > a:nth-child(1)',
    characters: '#tag-sidebar > li.tag-type-character > a:nth-child(1)'
  };
  images = ['#lowres', '#highres'];

  render(): void {
    const settings = `<h5 class="${this.name}" id="sett">Settings</h5><br>`;
    const chars = this.createInput('checkbox', '_chars', 'Characters?', 'char');
    const artist = this.createInput('checkbox', '_artist', 'Artist?', 'artist');
    const postfix = this.createInput('text', '_postfix', 'Append after tag', 'postfix');
    const divider = this.createInput('text', '_divider', 'Separator', 'divider');

    const imageUrl = this.getImage() ?? '';
    const btnTags = this.createButton('_tags', 'Tags', this.getTags());
    const btnImage = this.createButton('_image', 'Image', imageUrl);
    const btnSearch = this.createSearchButton(imageUrl);

    const parent = querySelector('#search-form');
    if (parent) {
      parent.insertAdjacentHTML(
        'beforeend',
        `<br>${btnTags}${btnImage}${btnSearch}<hr>
        ${settings}
        <ul class="${this.name}">
          ${postfix}${divider}${chars}${artist}
        </ul><br>`
      );
    }
  }
}
