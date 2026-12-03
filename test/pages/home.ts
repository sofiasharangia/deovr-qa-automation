import { urls } from "../testdata/urls";
import { $, $$, browser } from "@wdio/globals";

export class HomePage {
  public get firstVideo() {
    return $$('ul[class*="_grid_"] > li > article')[0];
  }

  public get firstVideoTitle() {
    return this.firstVideo.$("h3 a");
  }

  public get watchLaterButton() {
    return this.firstVideo.$('button[aria-label="Watch Later"]');
  }

  public get notification() {
    return $("#notifications-root > *");
  }

  public get profileButton() {
    return $('button[data-im-component="avatar"]');
  }

  public get menuButton() {
    return $('header button[class*="_menuButton_"]');
  }

  public get myPlaylists() {
    return $$('a[title="My Playlists"][href="/user-playlists"]')[0];
  }

  public async open() {
    await browser.url(urls.home);
  }

  public async waitForLogin() {
    await this.profileButton.waitForDisplayed();
  }
}

export default new HomePage();
