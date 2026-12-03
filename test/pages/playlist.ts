import { $, $$, browser } from "@wdio/globals";

export class PlaylistPage {
  public get watchLaterPlaylist() {
    return $('a[title="Watch later"][href="/playlists/watch-later"]');
  }

  public get videoTitles() {
    return $$('article h3 a[href*="playlist="]');
  }

  public get clearAllButton() {
    return $("button=Clear All");
  }

  public get clearPlaylistButton() {
    return $("button=Clear Playlist");
  }

  public async clearWatchLater() {
    await this.clearAllButton.waitForDisplayed();
    await this.clearAllButton.click();

    await this.clearPlaylistButton.waitForDisplayed();
    await this.clearPlaylistButton.click();

    await browser.waitUntil(async () => {
      return (await this.videoTitles.length) === 0;
    });
  }
}

export default new PlaylistPage();
