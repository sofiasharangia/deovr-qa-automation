import { expect, browser } from "@wdio/globals";
import { signInAsTestUser } from "../helpers/auth";
import { urls } from "../testdata/urls";
import HomePage from "../pages/home";
import PlaylistPage from "../pages/playlist";

// Test scenarios are sequential and share the same browser session.
// The Watch Later playlist must be empty before execution.
describe("Watch Later functionality", () => {
    let videoTitle: string;

    before(async () => {
        await signInAsTestUser();
        await HomePage.open();
    });

    it("should add a video to Watch Later", async () => {
        await HomePage.firstVideo.waitForDisplayed();

        // Store the original video title for further verification.
        videoTitle = await HomePage.firstVideoTitle.getText();

        // Hover over the video card to reveal the Watch Later button.
        await HomePage.firstVideo.moveTo();
        await HomePage.watchLaterButton.waitForDisplayed();
        await HomePage.watchLaterButton.click();

        await expect(HomePage.notification).toBeDisplayed();
    });

    it("should display the added video in Watch Later", async () => {
        // Expand the navigation menu if My Playlists is not visible.
        if (!(await HomePage.myPlaylists.isDisplayed())) {
            await HomePage.menuButton.click();
        }

        await HomePage.myPlaylists.waitForDisplayed();
        await HomePage.myPlaylists.click();

        await PlaylistPage.watchLaterPlaylist.waitForDisplayed();
        await PlaylistPage.watchLaterPlaylist.click();

        await expect(browser).toHaveUrl(urls.watchLater);

        await PlaylistPage.videoTitles[0].waitForDisplayed();

        const playlistVideoTitle =
            await PlaylistPage.videoTitles[0].getText();

        // Verify that the correct video was added only once.
        expect(playlistVideoTitle).toEqual(videoTitle);
        expect(await PlaylistPage.videoTitles.length).toEqual(1);
    });

    it("should preserve the added video after refreshing the page", async () => {
        await browser.refresh();

        await PlaylistPage.videoTitles[0].waitForDisplayed();

        const refreshedVideoTitle =
            await PlaylistPage.videoTitles[0].getText();

        // Verify that playlist content persists after a page refresh.
        expect(refreshedVideoTitle).toEqual(videoTitle);
        expect(await PlaylistPage.videoTitles.length).toEqual(1);
    });

    it("should clear the Watch Later playlist", async () => {
        await expect(browser).toHaveUrl(urls.watchLater);

        // Clean up test data and restore the initial playlist state.
        await PlaylistPage.clearWatchLater();

        expect(await PlaylistPage.videoTitles.length).toEqual(0);
    });
});