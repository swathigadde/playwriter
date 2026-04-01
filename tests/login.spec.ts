import{test, expect, BrowserContext} from '@playwright/test';
test('Login Verfication', async({ context, page }) => {
// // await page.goto('https://www.tutorialspoint.com/selenium/practice/text-box.php')
// // await page.fill('//input[@id="fullname"]','Swathi');
// // await page.waitForTimeout(3000);
// // await page.fill('//input[@id="email"]', 'swathi.g@gmail.com');
// // await page.waitForTimeout(3000);
// // await page.fill('//textarea[@id="address"]', '2608 Evergreen');
// // await page.waitForTimeout(3000);
// // await page.fill('//input[@id="password"]','Gadde');
// // await page.waitForTimeout(3000);
// // await page.click('//input[@type="submit"]');
// // await page.waitForTimeout(3000);
await page.goto('https://testautomationpractice.blogspot.com/')
  await page.waitForTimeout(3000);
    await page.fill('//input[@id="name"]', 'Vihaan');
    await page.waitForTimeout(3000);    
    await page.fill('//input[@id="email"]','vihaan.k@gmail.com');
    await page.waitForTimeout(3000);
    await page.fill('//input[@id="phone"]','5714717474');
    await page.waitForTimeout(3000);    
    await page.fill('//textarea[@id="textarea"]', '2608 Evergreen');
    await page.locator('//input[@id="female"]').check();
    await page.waitForTimeout(3000);  
    await expect(page.locator('//input[@id="female"]')).toBeChecked();
    await page.waitForTimeout(3000);
    await page.locator('//input[@id="sunday"]').check();
    await page.waitForTimeout(3000);
    await expect(page.locator('//input[@id="sunday"]')).toBeChecked();
    await page.waitForTimeout(3000);
    await page.locator('//input[@id="sunday"]').uncheck();
    await page.waitForTimeout(3000);
    await expect(page.locator('//input[@id="sunday"]')).not.toBeChecked();
    await page.waitForTimeout(3000);
const ch = await page.locator('//label[text()="Days:"]//following::input[@class="form-check-input"]').all();
for(const c of ch){
    await c.check();
   //  await page.waitForTimeout(4000);
}
//  await expect(page.locator('//label[text()="Days:"]//following::input[@class="form-check-input"]')).toBeChecked();
 await page.locator('//select[@id="country"]').scrollIntoViewIfNeeded();
 await page.selectOption('//select[@id="country"]','Canada')
 await page.waitForTimeout(6000);
// const sel = await page.$eval('//select[@id="country"]', el =>el.nodevalue);
 //console.log(sel);
 await expect(page.locator('//select[@id="country"]')).toHaveValue('canada');
 await page.selectOption('//select[@id="country"]','United States')
 await page.waitForTimeout(6000);
 await expect(page.locator('//select[@id="country"]')).toHaveValue('usa');
 await page.selectOption('//select[@id="country"]','United Kingdom')
 await page.waitForTimeout(6000);
 await expect(page.locator('//select[@id="country"]')).toHaveValue('uk');
 await page.selectOption('//select[@id="country"]','Germany')
 await page.waitForTimeout(6000);
 await expect(page.locator('//select[@id="country"]')).toHaveValue('germany');
 await page.selectOption('//select[@id="country"]','Japan')
 //await page.waitForTimeout(6000);
  await expect(page.locator('//select[@id="country"]')).toHaveValue('japan');
await page.selectOption('//select[@id="colors"]','Red');
await page.waitForTimeout(4000);
await expect(page.locator('//select[@id="colors"]')).toHaveValue('red');
await page.selectOption('//select[@id="animals"]','Cat');
await page.waitForTimeout(4000);
await expect(page.locator('//select[@id="animals"]')).toHaveValue('cat');
//await page.waitForTimeout(4000);

const arr = ['Canada','Japan'];
for (const c of arr){
    await page.selectOption('//select[@id="country"]',c)
    await page.waitForTimeout(6000);
    await expect(page.locator('//select[@id="country"]')).toHaveValue(c.toLocaleLowerCase());
}

await page.locator('//select[@id="country"]').scrollIntoViewIfNeeded();
await page.selectOption('//select[@id="country"]',{label:'Canada'});
 await page.waitForTimeout(6000);
 await expect(page.locator('//select[@id="country"]')).toHaveValue('canada');
 const v1 = await page.locator('//h2[text()="Mouse Hover"]').textContent();
 expect(v1?.trim()).toBe('Mouse Hover')
 const nav = await page.locator('//div[@id="crosscol"]//ul//li').allTextContents();
 for (const nav1 of nav){
    console.log(nav1);
 }
 await page.locator('#datepicker.hasDatepicker').click();
 await page.locator('a[data-date="10"]').click();
 await page.waitForTimeout(3000);
 await page.locator('//p[text()="Date Picker 2  (dd/mm/yyyy) : "]//input').click();
 await page.locator('a[data-date="11"]').click();
 await page.waitForTimeout(4000);
 const selectdate = await page.locator('#datepicker.hasDatepicker').inputValue();
 console.log(selectdate);
 expect(selectdate).toBe('02/10/2026');
 await page.selectOption('//select[@class="ui-datepicker-month"]','Dec');
  await page.waitForTimeout(4000);
  const today=new Date();
  today.setDate(today.getDate()+40)
  const day = String(today.getDate()).padStart(2,'0');
  const month = String(today.getMonth()+1).padStart(2,'0');
  const year = String(today.getFullYear())
  const futuredate = `${month}/${day}/${year}`;
  console.log(futuredate);
  await page.fill('#datepicker.hasDatepicker',futuredate)
  await page.waitForTimeout(4000);
  const drag = await page.locator('//div[@id="draggable"]')
  const drop = await page.locator('//div[@id="droppable"]')
  await drag.dragTo(drop); // syntax used in bdd
  await page.waitForTimeout(4000);
await page.locator('#singleFileInput').scrollIntoViewIfNeeded();
await page.locator('#singleFileInput').setInputFiles('tests/test.png')
await page.waitForTimeout(4000);
await page.waitForTimeout(6000);
await page.once('dialog', async dialog => { 
  await page.waitForTimeout(4000);
  console.log(dialog.message());
   //Log the alert message 
   expect(dialog.message()).toBe('I am an alert box!');
    await dialog.accept(); // Accept the alert 
    });
    await page.locator('#alertBtn').click();
await page.waitForTimeout(4000);
//})
// test('Login Details' , async({ page }) => { 
    
// });
// test ('Forgot Password', async({page}) =>{


// });

await page.locator('//button[@class="dropbtn"]').hover();
await page.waitForTimeout(4000);
await page.locator('//button[text()="Copy Text"]').dblclick();
await page.waitForTimeout(4000);
await page.locator('//button[text()="Copy Text"]').click({button: 'right'});
await page.locator('//div[@id="draggable"]').dragTo((page.locator('//div[@id="droppable"]')));
await page.waitForTimeout(4000);
await page.mouse.down();
await page.waitForTimeout(4000);
await page.mouse.up();
await page.waitForTimeout(4000);
await page.goto('https://www.tutorialspoint.com/selenium/practice/frames.php');
const frames = page.frameLocator('(//iframe[@src="new-tab-sample.php"])[2]');
const seleniumlink = frames.locator('//a[@title="back to Selenium Tutorial"]');
await seleniumlink.click();
await page.waitForTimeout(4000);
const [newtab] = await Promise.all([
    context.waitForEvent("page"),
    page.frameLocator('(//iframe[@src="new-tab-sample.php"])[2]').locator('//a[@title="back to Selenium Tutorial"]').click()
    
]);

//await newtab.waitForLoadState();
console.log(await newtab.title())
console.log(await newtab.url())
await page.bringToFront();
console.log(await page.url());
const row = await page.locator('//table[@name="BookTable"]');
const rowcount = await row.count();
for(let tb=0; tb < rowcount;tb++){
    const text = await row.nth(tb).locator('td').nth(1).allTextContents();
     expect(text).toContain('Amit');
}


});

