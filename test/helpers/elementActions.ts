import type { ChainablePromiseElement } from "webdriverio";

export async function waitElementAndDisplay(element: ChainablePromiseElement) {
  await element.waitForDisplayed();
}

export async function waitElementAndClick(element: ChainablePromiseElement) {
  await element.waitForClickable();
  await element.click();
}

export async function waitElementAndGetText(element: ChainablePromiseElement) {
  await element.waitForDisplayed();
  return await element.getText();
}

export async function waitElementAndHover(element: ChainablePromiseElement) {
  await element.waitForDisplayed();
  await element.moveTo();
}
