/**
 * Yande.re board adapter
 */

import { BaseBoard } from './BaseBoard';
import type { TagSelectors } from '../types';
import { querySelector } from '../utils/dom';

export class Yandere extends BaseBoard {
  name = 'yandere';
  status: 'beta' = 'beta';
  selectors: TagSelectors = {
    copyright: '.tag-type-copyright > a:nth-child(2)',
    artist: '.tag-type-artist > a:nth-child(2)',
    characters: '.tag-type-character > a:nth-child(2)'
  };
  images = ['#highres-show', '#highres'];

  render(): void {
    const settings = '<h5 id="sett">Settings</h5>';
    const chars = this.createInput('checkbox', '_chars', 'Characters?', 'char');
    const artist = this.createInput('checkbox', '_artist', 'Artist?', 'artist');
    const postfix = this.createInput('text', '_postfix', 'Append after tag', 'postfix');
    const divider = this.createInput('text', '_divider', 'Separator </br>', 'divider');

    const imageUrl = this.getImage() ?? '';
    const btnTags = this.createButton('_tags', 'Tags', this.getTags());
    const btnImage = this.createButton('_image', 'Image', imageUrl);
    const btnSearch = this.createSearchButton(imageUrl);

    const parent = querySelector('.sidebar');
    if (parent) {
      parent.insertAdjacentHTML(
        'afterbegin',
        `${btnTags}${btnImage}${btnSearch}<hr>
        ${settings}
        <ul class="${this.name}">
          ${chars}${artist}${postfix}${divider}
        </ul>`
      );
    }
  }
}
