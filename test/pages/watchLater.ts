import { $, $$, browser } from "@wdio/globals";
import * as actions from "../helpers/elementActions";

export class WatchLaterPage {
  public get watchLaterPlaylist() {
    return $('a[title="Watch later"][href="/playlists/watch-later"]');
  }

  public get watchLaterVideoTitles() {
    return $$('article h3 a[href*="playlist="]');
  }

  public get clearWatchLaterButton() {
    return $("button=Clear All");
  }

  public get confirmClearWatchLaterButton() {
    return $("button=Clear Playlist");
  }

  public async clearWatchLater() {
    await actions.waitElementAndClick(this.clearWatchLaterButton);
    await actions.waitElementAndClick(this.confirmClearWatchLaterButton);

    await browser.waitUntil(async () => {
      return (await this.watchLaterVideoTitles.length) === 0;
    });
  }
}

export default new WatchLaterPage();
