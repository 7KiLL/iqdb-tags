/**
 * Manga Drawing board adapter
 */

import { BaseBoard } from './BaseBoard';
import type { TagSelectors } from '../types';
import { querySelector } from '../utils/dom';

export class MangaDrawing extends BaseBoard {
  name = 'manga-drawing';
  status: 'alpha' = 'alpha';
  selectors: TagSelectors = {
    copyright: '.views-field-tid-2 > .field-content > a > span',
    artist: '.views-field-tid-3 > .field-content > a > span',
    characters: '.views-field-tid-1 > .field-content > a > span'
  };
  images = ['.imagecache.imagecache-display'];

  render(): void {
    const settings = `<h3 class="${this.name}" id="sett">SETTINGS:</h3>`;
    const chars = this.createInput('checkbox', '_chars', 'Characters?', 'char');
    const artist = this.createInput('checkbox', '_artist', 'Artist?', 'artist');
    const postfix = this.createInput('text', '_postfix', 'Append after tag', 'postfix');
    const divider = this.createInput('text', '_divider', 'Separator', 'divider');

    const imageUrl = this.getImage() ?? '';
    const btnTags = this.createButton('_tags', 'Tags', this.getTags());
    const btnImage = this.createButton('_image', 'Image', imageUrl);
    const btnSearch = this.createSearchButton(imageUrl);

    const parent = querySelector('#block-panels_mini-node_info_block_pane');
    if (parent) {
      parent.insertAdjacentHTML(
        'afterbegin',
        `<br><div class="${this.name} iqdb-box">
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
