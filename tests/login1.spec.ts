import{test, expect} from '@playwright/test';
test('Login Details' , async({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.waitForTimeout(3000);
    await page.fill('//input[@id="name"]', 'Vihaan');
    await page.waitForTimeout(3000);    
    await page.fill('//input[@id="email"]','vihaan.k@gmail.com');
    await page.waitForTimeout(3000);
    await page.fill('//input[@id="phone"]','5714717474');
    await page.waitForTimeout(3000);    
    await page.fill('//textarea[@id="textarea"]', '2608 Evergreen');
    await page.waitForTimeout(3000); 
 });