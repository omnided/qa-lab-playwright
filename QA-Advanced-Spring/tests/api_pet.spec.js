const { test, expect } = require('@playwright/test');

test('Повний життєвий цикл улюбленця (CRUD)', async ({ request }) => {
  // Генеруємо випадковий ID, щоб не конфліктувати з іншими тестувальниками
  const petId = Math.floor(Math.random() * 1000000);
  console.log(`Починаємо тест для котика з ID: ${petId}`);

  // Шляхи вказано БЕЗ початкового слешу ('pet', а не '/pet'): інакше Playwright
  // відкидає /v2 з baseURL і запит іде на https://petstore.swagger.io/pet (404 nginx).

  // 1. CREATE (POST) - Створюємо
  const createResponse = await request.post('pet', {
    data: {
      id: petId,
      name: "QA-Student-Cat",
      status: "available"
    }
  });
  expect(createResponse.ok()).toBeTruthy();
  const createdPet = await createResponse.json();
  expect(createdPet.name).toBe("QA-Student-Cat");
  console.log('✅ Котик успішно створений!');

  // 2. READ (GET) - Перевіряємо, чи він дійсно є в базі
  const getResponse = await request.get(`pet/${petId}`);
  expect(getResponse.status()).toBe(200);
  const fetchedPet = await getResponse.json();
  expect(fetchedPet.id).toBe(petId);
  console.log('✅ Котик успішно знайдений у базі!');

  // ЕКСПЕРИМЕНТ (етап 4): кроки 3 і 4 тимчасово закоментовані, щоб котик лишився в базі
  // // 3. DELETE (DELETE) - Видаляємо
  // const deleteResponse = await request.delete(`pet/${petId}`);
  // expect(deleteResponse.status()).toBe(200);
  // console.log('✅ Котик успішно видалений!');

  // // 4. VERIFY DELETED (GET) - Перевіряємо, що його більше немає
  // const verifyDelete = await request.get(`pet/${petId}`);
  // expect(verifyDelete.status()).toBe(404); // 404 Not Found - це саме те, що ми очікуємо
  // console.log('✅ Перевірка підтвердила: котика більше немає (404 Not Found).');
});
