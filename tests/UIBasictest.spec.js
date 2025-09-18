const {test, expect} = require('@playwright/test'); // CommonJS module system

test('Browser Context Playwright Text', async({browser}) => // Destructuring assignment
{   
    //Playwright code    
    const context = await browser.newContext(); // Creates a fresh browser context
    const page = await context.newPage(); // Opens a new tab in that context
    await page.goto('https://www.facebook.com/'); // Navigates to facebook.com
    console.log(await page.title()); // Prints the page title in the console
    await expect(page).toHaveTitle(/Facebook/); // Assertion to check if the title contains "Facebook"
}
);

test('Page Playwright Text', async({page}) => // Destructuring assignment
{
    //Playwright code   
    await page.goto('https://www.google.com/'); // Navigates to google.com
    console.log(await page.title()); // Prints the page title in the console  
    await expect(page).toHaveTitle(/Google/); // Assertion to check if the title contains "Google"
}
);