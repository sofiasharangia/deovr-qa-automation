import { expect, browser } from "@wdio/globals";
import { signInAsTestUser } from "../helpers/auth";
import { urls } from "../testdata/urls";
import HomePage from "../pages/home";
import WatchLaterPage from "../pages/watchLater.ts";
import * as actions from "../helpers/elementActions";

describe("Watch Later functionality", () => {
  let videoTitle: string;

  before(async () => {
    await signInAsTestUser();
    await HomePage.open();
  });

  it("should add a video to Watch Later", async () => {
    videoTitle = await actions.waitElementAndGetText(HomePage.firstVideoTitle);

    await actions.waitElementAndHover(HomePage.firstVideo);
    await actions.waitElementAndClick(HomePage.watchLaterButton);

    await expect(HomePage.notification).toBeDisplayed();
  });

  it("should display the added video in Watch Later", async () => {
    if (!(await HomePage.myPlaylists.isDisplayed())) {
      await actions.waitElementAndClick(HomePage.menuButton);
    }

    await actions.waitElementAndClick(HomePage.myPlaylists);
    await actions.waitElementAndClick(WatchLaterPage.watchLaterLink);

    await expect(browser).toHaveUrl(urls.watchLater);

    const playlistVideoTitle = await actions.waitElementAndGetText(
      WatchLaterPage.watchLaterVideoTitles[0],
    );

    expect(playlistVideoTitle).toEqual(videoTitle);
    expect(await WatchLaterPage.watchLaterVideoTitles.length).toEqual(1);
  });

  it("should preserve the added video after refreshing the page", async () => {
    await browser.refresh();

    const refreshedVideoTitle = await actions.waitElementAndGetText(
      WatchLaterPage.watchLaterVideoTitles[0],
    );

    expect(refreshedVideoTitle).toEqual(videoTitle);
    expect(await WatchLaterPage.watchLaterVideoTitles.length).toEqual(1);
  });

  it("should clear the Watch Later playlist", async () => {
    await expect(browser).toHaveUrl(urls.watchLater);

    await WatchLaterPage.clearWatchLater();

    expect(await WatchLaterPage.watchLaterVideoTitles.length).toEqual(0);
  });
});
