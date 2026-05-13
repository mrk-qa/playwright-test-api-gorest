const { test, expect } = require('@playwright/test');
const { generateUser } = require('../fixtures/userData');
const userService = require('../services/userService');

test.describe('CRUD Users - GoRest API', () => {

  let userId;

  test.beforeAll(async ({ request }) => {
    const user = generateUser();

    const response = await userService.createUser(request, user);
    expect(response.status()).toBe(201);

    const body = await response.json();
    userId = body.id;
    console.log(`Usuário criado com ID: ${userId}`);
  });

  test('GET - Buscar usuário', async ({ request }) => {
    const response = await userService.getUser(request, userId);
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.id).toBe(userId);
  });

  test('PUT - Atualizar usuário', async ({ request }) => {
    const updatedData = {
      name: 'Updated QA User'
    };

    const response = await userService.updateUser(request, userId, updatedData);
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.name).toBe(updatedData.name);
  });

  test('DELETE - Remover usuário', async ({ request }) => {
    const response = await userService.deleteUser(request, userId);
    expect(response.status()).toBe(204);
  });

});