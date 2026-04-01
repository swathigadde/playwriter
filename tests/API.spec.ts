import {test, Page,request,expect} from '@playwright/test'
const OrderPayload = {orders: [{country: "United States", productOrderedId: "6960eac0c941646b7a8b3e68"}]}
let orderId: string;
// test('API automation', async({ page ,request}) => {
//     const response = await request.post('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login', 
//         { data: { username: 'Admin', password: 'admin123' } });
//     const token = (await response.json()).token;    
//      await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');    
//      await page.evaluate((token)=>{
//         localStorage.setItem('authToken',token);
//      },token);
//      await page.reload();
//      await page.waitForTimeout(6000);
// });  

test('Login via API and test UI', async ({ page, request }) => {

  // ✅ Step 1: Login via API (CORRECT ENDPOINT)
  const response = await request.post(
    'https://rahulshettyacademy.com/api/ecom/auth/login',
    {
      data: {
        userEmail: 'test500@gmail.com',
        userPassword: 'Test#1345'
      }
    }
  );
  // ✅ Validate response
  expect(response.ok()).toBeTruthy();

  // ✅ Debug (optional but useful)
  console.log('Status:', response.status());
  console.log('Response Text:', await response.text());

  // ✅ Parse JSON safely
  const loginResponseJson = await response.json();
  const token = loginResponseJson.token;

  console.log('Token:', token);

  // ❗ IMPORTANT: Inject token BEFORE page loads
  await page.addInitScript((token) => {
    localStorage.setItem('token', token);
  }, token);

  // ✅ Step 2: Go to app (skip login UI)
  await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

  // ✅ Step 3: Assertion (logged-in state)
  await expect(page.locator('.fa-sign-out')).toBeVisible();

  const orderResponse = await request.post('https://rahulshettyacademy.com/api/ecom/order/create-order'
    , { data : OrderPayload,
      headers: {
        'Authorization': token,
        'Content-Type': 'application/json'   
      }
    });
  expect(orderResponse.ok()).toBeTruthy();
  const orderResponseJson = await orderResponse.json();
  orderId = orderResponseJson.orders[0];
  console.log('Order ID:', orderId);
  await page.goto('https://rahulshettyacademy.com/client/#/dashboard/myorders');  
  await page.waitForResponse('https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*');
  const orderLocator = page.locator(`//th[@scope='row' and text()='${orderId}']`);
    await expect(orderLocator).toBeVisible();

    
  });