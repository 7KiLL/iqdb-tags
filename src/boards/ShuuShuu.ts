/**
 * E-ShuuShuu board adapter
 */

import { BaseBoard } from './BaseBoard';
import type { TagSelectors } from '../types';
import { querySelector, querySelectorAll } from '../utils/dom';

export class ShuuShuu extends BaseBoard {
  name = 'shuushuu';
  status: 'beta' = 'beta';
  selectors: TagSelectors = {
    copyright: 'dd[id^="quicktag2"] > .tag > a',
    artist: 'dd[id^="quicktag3"] > .tag > a',
    characters: 'dd[id^="quicktag4"] > .tag > a'
  };
  images = ['.thumb_image'];

  createButtons(element: Element): void {
    const btnTags = this.createButton('_tags', 'Tags', this.getTags(element), ' _tags');
    const btnImage = this.createButton('_image', 'Image', this.getImage(element, '.thumb_image > img') ?? '');
    const btnSearch = this.createSearchButton(this.getImage(element, '.thumb_image > img') ?? '');

    const parent = querySelector('.meta', element);
    if (parent) {
      parent.insertAdjacentHTML('afterbegin', `${btnTags}${btnImage}${btnSearch}<br>`);
    }
  }

  updateTags(): void {
    const posts = querySelectorAll('.image_thread');
    for (const post of posts) {
      const tagButton = querySelector<HTMLButtonElement>('._tags', post);
      if (tagButton) {
        tagButton.setAttribute('data-clipboard-text', this.getTags(post));
      }
    }
  }

  render(): void {
    const posts = querySelectorAll('.image_thread');
    for (const post of posts) {
      this.createButtons(post);
    }

    const settings = '<h2 id="sett">Settings</h2>';
    const chars = this.createInput('checkbox', '_chars', 'Characters?', 'char');
    const artist = this.createInput('checkbox', '_artist', 'Artist?', 'artist');
    const postfix = this.createInput('text', '_postfix', 'Append after tag', 'postfix');
    const divider = this.createInput('text', '_divider', 'Separator', 'divider');

    const checkboxes = querySelector('#sidebar');
    if (checkboxes) {
      checkboxes.insertAdjacentHTML(
        'afterbegin',
        `<div class="display">
          ${settings}
          <ul>
            ${chars}${artist}${postfix}${divider}
          </ul>
        </div>`
      );
    }
  }
}
