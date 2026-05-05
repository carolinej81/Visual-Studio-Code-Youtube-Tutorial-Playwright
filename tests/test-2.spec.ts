import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc/');
  await expect(page.getByRole('heading', { name: 'todos' })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'What needs to be done?' })).toBeVisible();
  await expect(page.getByText('Double-click to edit a todo')).toBeVisible();
  await expect(page.getByText('Created by Remo H. Jansen')).toBeVisible();
  await expect(page.getByText('Part of TodoMVC')).toBeVisible();
  
  await page.close();
});

//Enter a new todo
test('enter a new todo', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc/');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('Buy milk');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
  await expect(page.getByTestId('todo-title')).toHaveText('Buy milk');
  await expect(page.getByRole('checkbox', { name: 'Toggle Todo' })).not.toBeChecked();
  await page.getByTestId('todo-item').first().hover();
  await expect(page.getByRole('button', { name: 'Delete' })).toBeVisible();

  //Assert the todo count is updated
  await expect(page.getByTestId('todo-count')).toHaveText('1 item left');

  await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('Cash in Gcash');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
  //Assert the todo count is updated
  await expect(page.getByTestId('todo-count')).toHaveText('2 items left');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('create a ReadMe file');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
  //Assert the todo count is updated
  await expect(page.getByTestId('todo-count')).toHaveText('3 items left');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).fill('complete a tutorial on playwright.dev');
  await page.getByRole('textbox', { name: 'What needs to be done?' }).press('Enter');
  //Assert the todo count is updated
  await expect(page.getByTestId('todo-count')).toHaveText('4 items left');

  //Assert Clear Completed button is not visible when there are no completed todos
  await expect(page.getByRole('button', { name: 'Clear completed' })).not.toBeVisible();

  //Complete the third todo
  await page.getByRole('checkbox', { name: 'Toggle Todo' }).nth(2).check();
  await expect(page.getByRole('checkbox', { name: 'Toggle Todo' }).nth(2)).toBeChecked();
  
  //Assert Clear Completed button is visible when there is a completed todo
  await expect(page.getByRole('button', { name: 'Clear completed' })).toBeVisible();

  //Assert the completed task is strikethrough
  await expect(page.getByTestId('todo-title').nth(2)).toHaveCSS('text-decoration-line', 'line-through');

  //Assert the todo count is updated
  await expect(page.getByTestId('todo-count')).toHaveText('3 items left');

  //Assert the completed task is displayed in the Completed filter
  await page.getByRole('link', { name: 'Completed' }).click();
  await expect(page.getByTestId('todo-title').first()).toHaveText('create a ReadMe file'); 

  //Assert Active filter only displays active tasks
  await page.getByRole('link', { name: 'Active' }).click();
  await expect(page.getByTestId('todo-title').first()).toHaveText('Buy milk');
  await expect(page.getByTestId('todo-title').nth(1)).toHaveText('Cash in Gcash');
  await expect(page.getByTestId('todo-title').nth(2)).toHaveText('complete a tutorial on playwright.dev');   

  //Delete the first todo
  await page.getByTestId('todo-item').first().hover();
  await page.getByRole('button', { name: 'Delete' }).first().click();
  await expect(page.getByTestId('todo-title').first()).not.toHaveText('Buy milk');

  //Assert the todo count is updated
  await expect(page.getByTestId('todo-count')).toHaveText('2 items left');  

  //Assert All filter displays all tasks and the count is correct
  await page.getByRole('link', { name: 'All' }).click();
  await expect(page.getByTestId('todo-title').first()).toHaveText('Cash in Gcash');
  await expect(page.getByTestId('todo-title').nth(1)).toHaveText('create a ReadMe file');
  //Assert the completed task is still strikethrough in the All filter
  await expect(page.getByTestId('todo-title').nth(1)).toHaveCSS('text-decoration-line', 'line-through');

  await expect(page.getByTestId('todo-title').nth(2)).toHaveText('complete a tutorial on playwright.dev');  
  await expect(page.getByTestId('todo-count')).toHaveText('2 items left');

  //Assert Active filter only displays active tasks and the count is correct after deleting a task
  await page.getByRole('link', { name: 'Active' }).click();
  await expect(page.getByTestId('todo-title').first()).toHaveText('Cash in Gcash');
  await expect(page.getByTestId('todo-title').nth(1)).toHaveText('complete a tutorial on playwright.dev');   
  await expect(page.getByTestId('todo-count')).toHaveText('2 items left');

  //Clear completed tasks and assert the count is updated. 
  await page.getByRole('button', { name: 'Clear completed' }).click();
  await expect(page.getByTestId('todo-title').first()).toHaveText('Cash in Gcash');
  await expect(page.getByTestId('todo-title').nth(1)).toHaveText('complete a tutorial on playwright.dev');   
  await expect(page.getByTestId('todo-count')).toHaveText('2 items left');
 
  //Assert Completed filter does not display any tasks after clearing completed tasks
  await page.getByRole('link', { name: 'Completed' }).click();
  //Assert Completed filter does not have any tasks after clearing completed tasks  
  await expect(page.getByTestId('todo-title')).not.toBeVisible();

  await page.close(); 
});



//Close the browser
test('close the browser', async ({ page }) => {
  await page.close();
});