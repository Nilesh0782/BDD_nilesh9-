import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';

const { Given, When, Then } = createBdd();

Given('User navigates to the registration page', async ({ page }) => {
  // Demo Web Shop ka registration page open karein
  await page.goto('https://demowebshop.tricentis.com/register');
});

When('User fills the registration form with valid details', async ({ page }) => {
  // Gender select karein
  await page.check('#gender-male');

  // Name fields fill karein
  await page.fill('#FirstName', 'Nilesh');
  await page.fill('#LastName', 'Automation');

  // Har baar unique email generate karne ke liye timestamp use kiya hai
  const uniqueEmail = `nilesh_bdd_${Date.now()}@test.com`;
  await page.fill('#Email', uniqueEmail);

  // Password fields fill karein
  await page.fill('#Password', 'Password@123');
  await page.fill('#ConfirmPassword', 'Password@123');
});

When('User submits the registration form', async ({ page }) => {
  // Register button click karein
  await page.click('#register-button');
});

Then('User should see the registration success message {string}', async ({ page }, expectedMessage: string) => {
  // Success message element locate karein
  const successMessageLocator = page.locator('.page-body .result');
  
  // Message validation text match karein
  await expect(successMessageLocator).toHaveText(expectedMessage.trim());
});