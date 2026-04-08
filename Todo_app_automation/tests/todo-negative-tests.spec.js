const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.goto('https://todomvc.com/examples/react/dist/');
});

async function addTodo(page, todoText) {
  const input = page.getByPlaceholder('What needs to be done?');
  await input.fill(todoText);
  await input.press('Enter');
}

test.describe('Negative tests for Todo app', () => {
    test('Should not add empty todo item', async ({ page }) => {
        const input = page.getByPlaceholder('What needs to be done?');
        await input.press('Enter');
        await expect(page.locator('.todo-list li') ).toHaveCount(0);
    });

    test('Should not add todo item with only spaces', async ({ page }) => {
        const input = page.getByPlaceholder('What needs to be done?');
        await input.fill('   ');
        await input.press('Enter');
        await expect(page.locator('.todo-list li') ).toHaveCount(0);
    });
    test('Should allow duplicate todo items', async ({ page }) => {
        await addTodo(page, 'Task 1');
        await addTodo(page, 'Task 1');
        const todoItems = page.locator('.todo-list li');
        await expect(todoItems).toHaveCount(2);
    });

     // Delete button hidden without hover
  test('Delete button should NOT be visible without hover', async ({ page }) => {
    await addTodo(page, 'Task 1');
    const deleteButton = page.locator('.destroy');
    await expect(deleteButton).not.toBeVisible();
  });

    //  Very long input
  test('Should handle very long todo text', async ({ page }) => {
    const longText = 'A'.repeat(500);
    await addTodo(page, longText);

    const item = page.locator('.todo-list li');
    await expect(item).toHaveText(longText);
  });

  // Special characters
  test('Should handle special characters in todo', async ({ page }) => {
    const specialText = '!@#$%^&*()_+{}[]';
    await addTodo(page, specialText);
    const item = page.locator('.todo-list li');
    await expect(item).toBeVisible();
    await expect(item).toContainText('!@#$%^');
  });
  });


