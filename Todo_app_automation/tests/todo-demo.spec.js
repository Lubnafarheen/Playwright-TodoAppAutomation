const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.goto('https://todomvc.com/examples/react/dist/');
});

async function addTodo(page, todoText) {
  const input = page.getByPlaceholder('What needs to be done?');
  await input.fill(todoText);
  await input.press('Enter');
}
test.describe('Todo app tests - Positive scenarios', () => {
test('Add multiple todo items', async ({ page }) => {
  await addTodo(page, 'Buy groceries');
  await addTodo(page, 'Drop kids to school');
  await addTodo(page, 'Go for a walk');
  await addTodo(page, 'Apply for jobs');

  const todoItems = page.locator('.todo-list li');
  await expect(todoItems).toHaveCount(4);
});

  test('Mark a todo item as completed', async ({ page }) => {
    await addTodo(page,  'Pray');
    const firstTodo = page.locator('.todo-list li').first();
    await firstTodo.locator('.toggle').check();
    await expect(firstTodo).toHaveClass(/completed/);
  });

  test('Delete todo item', async ({ page }) => {
  await addTodo(page,  'Laundry');
  const firstTodo = page.locator('.todo-list li').first();
  await firstTodo.hover();
  await firstTodo.locator('.destroy').click();
  await expect(page.locator('.todo-list li')).toHaveCount(0);
});
});