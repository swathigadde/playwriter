import{test, expect} from '@playwright/test';
test('Login Verfication', async({ page }) => {
// await page.goto('https://www.tutorialspoint.com/selenium/practice/text-box.php')
// await page.fill('//input[@id="fullname"]','Swathi');
// await page.waitForTimeout(3000);
// await page.fill('//input[@id="email"]', 'swathi.g@gmail.com');
// await page.waitForTimeout(3000);
// await page.fill('//textarea[@id="address"]', '2608 Evergreen');
// await page.waitForTimeout(3000);
// await page.fill('//input[@id="password"]','Gadde');
// await page.waitForTimeout(3000);
// await page.click('//input[@type="submit"]');
// await page.waitForTimeout(3000);
await page.goto('https://testautomationpractice.blogspot.com/')
    // await page.waitForTimeout(3000);
    // await page.fill('//input[@id="name"]', 'Vihaan');
    // await page.waitForTimeout(3000);    
    // await page.fill('//input[@id="email"]','vihaan.k@gmail.com');
    // await page.waitForTimeout(3000);
    // await page.fill('//input[@id="phone"]','5714717474');
    // await page.waitForTimeout(3000);    
    // await page.fill('//textarea[@id="textarea"]', '2608 Evergreen');
    // await page.locator('//input[@id="female"]').check();
    // await page.waitForTimeout(3000);  
    // await expect(page.locator('//input[@id="female"]')).toBeChecked();
    // await page.waitForTimeout(3000);
    // await page.locator('//input[@id="sunday"]').check();
    // await page.waitForTimeout(3000);
    // await expect(page.locator('//input[@id="sunday"]')).toBeChecked();
    // await page.waitForTimeout(3000);
    // await page.locator('//input[@id="sunday"]').uncheck();
    // await page.waitForTimeout(3000);
    // await expect(page.locator('//input[@id="sunday"]')).not.toBeChecked();
    // await page.waitForTimeout(3000);
// const ch = await page.locator('//label[text()="Days:"]//following::input[@class="form-check-input"]').all();
// for(const c of ch){
//     await c.check();
//    //  await page.waitForTimeout(4000);
// }
// //  await expect(page.locator('//label[text()="Days:"]//following::input[@class="form-check-input"]')).toBeChecked();
//  await page.locator('//select[@id="country"]').scrollIntoViewIfNeeded();
//  await page.selectOption('//select[@id="country"]','Canada')
//  await page.waitForTimeout(6000);
// // const sel = await page.$eval('//select[@id="country"]', el =>el.nodevalue);
//  //console.log(sel);
//  await expect(page.locator('//select[@id="country"]')).toHaveValue('canada');
//  await page.selectOption('//select[@id="country"]','United States')
//  await page.waitForTimeout(6000);
//  await expect(page.locator('//select[@id="country"]')).toHaveValue('usa');
//  await page.selectOption('//select[@id="country"]','United Kingdom')
//  await page.waitForTimeout(6000);
//  await expect(page.locator('//select[@id="country"]')).toHaveValue('uk');
//  await page.selectOption('//select[@id="country"]','Germany')
//  await page.waitForTimeout(6000);
//  await expect(page.locator('//select[@id="country"]')).toHaveValue('germany');
//  await page.selectOption('//select[@id="country"]','Japan')
//  //await page.waitForTimeout(6000);
//   await expect(page.locator('//select[@id="country"]')).toHaveValue('japan');
// await page.selectOption('//select[@id="colors"]','Red');
// await page.waitForTimeout(4000);
// await expect(page.locator('//select[@id="colors"]')).toHaveValue('red');
// await page.selectOption('//select[@id="animals"]','Cat');
// await page.waitForTimeout(4000);
// await expect(page.locator('//select[@id="animals"]')).toHaveValue('cat');
// //await page.waitForTimeout(4000);

// const arr = ['Canada','Japan'];
// for (const c of arr){
//     await page.selectOption('//select[@id="country"]',c)
//     await page.waitForTimeout(6000);
//     await expect(page.locator('//select[@id="country"]')).toHaveValue(c.toLocaleLowerCase());
// }

// await page.locator('//select[@id="country"]').scrollIntoViewIfNeeded();
// await page.selectOption('//select[@id="country"]',{label:'Canada'});
//  await page.waitForTimeout(6000);
//  await expect(page.locator('//select[@id="country"]')).toHaveValue('canada');
 const v1 = await page.locator('//h2[text()="Mouse Hover"]').textContent();
 expect(v1?.trim()).toBe('Mouse Hover')
 const nav = await page.locator('//div[@id="crosscol"]//ul//li').allTextContents();
 for (const nav1 of nav){
    console.log(nav1);
 }
})
// test('Login Details' , async({ page }) => { 
    
// });
// test ('Forgot Password', async({page}) =>{


// });
