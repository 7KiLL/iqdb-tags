/**
 * Anime Pictures board adapter
 */

import { BaseBoard } from './BaseBoard';
import type { TagSelectors } from '../types';
import { querySelector } from '../utils/dom';

export class AnimePictures extends BaseBoard {
  name = 'anime-pictures';
  status: 'alpha' = 'alpha';
  selectors: TagSelectors = {
    copyright: '.tags > li.green:first-of-type > a',
    artist: '.tags > li.orange > a',
    characters: '.tags > li.blue > a'
  };
  images = ['#big_preview', '.download_icon'];

  render(): void {
    const settings = `<h1 class="${this.name}" id="sett">Settings</h1>`;
    const chars = this.createInput('checkbox', '_chars', 'Characters?', 'char');
    const artist = this.createInput('checkbox', '_artist', 'Artist?', 'artist');
    const postfix = this.createInput('text', '_postfix', 'Append after tag', 'postfix');
    const divider = this.createInput('text', '_divider', 'Separator', 'divider');

    const imageUrl = this.getImage() ?? '';
    const btnTags = this.createButton('_tags', 'Tags', this.getTags());
    const btnImage = this.createButton('_image', 'Image', imageUrl);
    const btnSearch = this.createSearchButton(imageUrl);

    const parent = querySelector('.sidebar_block');
    if (parent) {
      parent.insertAdjacentHTML(
        'afterend',
        `<br><div class="${this.name}">
          <div class="${this.name} title">
            ${btnTags}${btnImage}${btnSearch}
          </div>
          ${settings}
          <ul class="${this.name}">
            ${postfix}${divider}${chars}${artist}
          </ul><br>
        </div>`
      );
    }
  }
}
