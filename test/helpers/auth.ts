import HomePage from "../pages/home";
import LoginPage from "../pages/login";
import { testUser } from "../testdata/users";

export async function signInAsTestUser() {
  await LoginPage.open();
  await LoginPage.login(testUser.username, testUser.password);
  await HomePage.waitForLogin();
}
