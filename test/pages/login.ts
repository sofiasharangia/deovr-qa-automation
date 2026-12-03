import { $, browser } from "@wdio/globals";
import { urls } from "../testdata/urls";

export class LoginPage {
  public get usernameInput() {
    return $("aria/Username or e-mail");
  }

  public get passwordInput() {
    return $("aria/Password");
  }

  public get signInButton() {
    return $("button=Sign In");
  }

  public async open() {
    await browser.url(urls.login);
  }

  public async login(username: string, password: string) {
    await this.usernameInput.setValue(username);
    await this.passwordInput.setValue(password);
    await this.signInButton.click();
  }
}

export default new LoginPage();
