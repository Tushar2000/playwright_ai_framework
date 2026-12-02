import { Locator, Page } from '@playwright/test';

export class LoginPage {
  private readonly page: Page;

  // Locators
  private readonly loginForm: Locator;
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly loginError: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.loginForm = page.getByRole('form', { name: 'Login' });
    this.usernameInput = page.getByRole('textbox', { name: 'Username' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.loginError = page.getByRole('alert');
  }

  /**
   * Returns the login form locator for page assertions.
   * @returns Locator for the login form
   */
  getLoginForm(): Locator {
    return this.loginForm;
  }

  /**
   * Returns the login error locator for validation.
   * @returns Locator for the login error alert
   */
  getLoginError(): Locator {
    return this.loginError;
  }

  /**
   * Signs in with the supplied credentials.
   * @param username - Sauce Demo username
   * @param password - Sauce Demo password
   */
  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
