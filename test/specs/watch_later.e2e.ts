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
    await actions.waitElementAndClick(WatchLaterPage.watchLaterPlaylist);

    await expect(browser).toHaveUrl(urls.watchLater);

    await expect(WatchLaterPage.watchLaterVideoTitles)
        .toBeElementsArrayOfSize(1);

    const firstWatchLaterVideoTitle = await actions.waitElementAndGetText(
        WatchLaterPage.watchLaterVideoTitles[0]
    );

    expect(firstWatchLaterVideoTitle).toEqual(videoTitle);
});

  it("should preserve the added video after refreshing the page", async () => {
    await browser.refresh();

    await expect(WatchLaterPage.watchLaterVideoTitles)
        .toBeElementsArrayOfSize(1);

    await expect(WatchLaterPage.watchLaterVideoTitles[0])
        .toHaveText(videoTitle);
});

  it("should clear the Watch Later playlist", async () => {
    await expect(browser).toHaveUrl(urls.watchLater);

    await WatchLaterPage.clearWatchLater();

    await expect(WatchLaterPage.watchLaterVideoTitles).toBeElementsArrayOfSize(0);
  });
});
