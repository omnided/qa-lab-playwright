const { test, expect } = require('@playwright/test');

// Автотести для навчального сайту https://academybugs.com/
// Кожен тест відповідає тест-кейсу з колонки «Беклог» на дошці Trello.

test.describe('Фінальний набір тестів для AcademyBugs.com', () => {

  // ТЕСТ #1 (TC-01): УСПІШНИЙ ПЕРЕХІД НА СТОРІНКУ ТОВАРУ
  test('TC-01 Перевірка успішного переходу на сторінку товару', async ({ page }) => {
    // Крок 1: Відкриваємо сторінку зі списком усіх товарів
    await page.goto('https://academybugs.com/find-bugs/');

    // Крок 2: Знаходимо посилання на товар "DNK Yellow Shoes" і клікаємо на нього
    await page.getByRole('link', { name: 'DNK Yellow Shoes' }).first().click();

    // Крок 3: Перевіряємо, що ми на сторінці товару, а перший заголовок <h1> містить назву
    await expect(page).toHaveURL(/.*store\/dnk-yellow-shoes/);
    await expect(page.locator('h1').first()).toHaveText('DNK Yellow Shoes');
  });

  // ТЕСТ #2 (TC-02): ДОДАВАННЯ ТОВАРУ В КОШИК
  test('TC-02 Перевірка додавання товару в кошик', async ({ page }) => {
    // Крок 1: Відкриваємо сторінку товару "Blue Tshirt"
    await page.goto('https://academybugs.com/store/blue-tshirt/');

    // Крок 2: Натискаємо на кнопку "ADD TO CART"
    await page.getByRole('button', { name: 'ADD TO CART' }).click();

    // Крок 3: Перевіряємо, що нас перекинуло на сторінку кошика
    await expect(page).toHaveURL(/.*my-cart/);

    // Крок 4: У кошику є посилання з точною назвою товару.
    // На сторінці кошика таких посилань два (рядок кошика та міні-кошик),
    // тому беремо перше, інакше Playwright видасть помилку strict mode violation.
    await expect(page.getByRole('link', { name: 'Blue Tshirt' }).first()).toBeVisible();
  });

  // ТЕСТ #3 (TC-03): ЗБІЛЬШЕННЯ КІЛЬКОСТІ ТОВАРУ КНОПКОЮ «+»
  test('TC-03 Перевірка збільшення кількості товару кнопкою «+»', async ({ page }) => {
    // Крок 1: Відкриваємо сторінку товару "DNK Yellow Shoes"
    await page.goto('https://academybugs.com/store/dnk-yellow-shoes/');

    // Крок 2: Перевіряємо, що за замовчуванням кількість дорівнює 1
    const quantity = page.locator('input[name="ec_quantity"]').first();
    await expect(quantity).toHaveValue('1');

    // Крок 3: Натискаємо кнопку «+»
    await page.locator('input.ec_plus').first().click();

    // Крок 4: Кількість збільшилась до 2
    await expect(quantity).toHaveValue('2');
  });

  // ТЕСТ #4 (TC-04): ВІДОБРАЖЕННЯ ЦІНИ НА СТОРІНЦІ ТОВАРУ
  test('TC-04 Перевірка ціни товару на сторінці товару', async ({ page }) => {
    // Крок 1: Відкриваємо сторінку товару "DNK Yellow Shoes"
    await page.goto('https://academybugs.com/store/dnk-yellow-shoes/');

    // Крок 2: Ціна товару дорівнює ціні з каталогу ($45.00)
    await expect(page.locator('.ec_details_price').first()).toContainText('$45.00');

    // Крок 3: Кнопка «ADD TO CART» присутня та активна
    await expect(page.getByRole('button', { name: 'ADD TO CART' })).toBeEnabled();
  });

  // ТЕСТ #5 (BUG-03): ПЕРЕВІРКА ПІДСУМКОВОЇ СУМИ В КОШИКУ
  // Тест фіксує відомий дефект BUG-03: Grand Total не дорівнює Subtotal + Shipping.
  // test.fail() означає «очікувано падає»: поки баг не виправлено, тест вважається пройденим,
  // а коли розробники виправлять баг — тест «впаде» і нагадає зняти позначку.
  test('BUG-03 Grand Total дорівнює Subtotal + Shipping', async ({ page }) => {
    test.fail(true, 'Відомий дефект BUG-03: неправильно рахується Grand Total у кошику');

    await page.goto('https://academybugs.com/store/blue-tshirt/');
    await page.getByRole('button', { name: 'ADD TO CART' }).click();
    await expect(page).toHaveURL(/.*my-cart/);

    const money = async (sel) =>
      parseFloat((await page.locator(sel).first().innerText()).replace(/[^0-9.]/g, ''));
    const subtotal = await money('#ec_cart_subtotal');
    const shipping = await money('#ec_cart_shipping');
    const total = await money('#ec_cart_total');

    expect(total).toBeCloseTo(subtotal + shipping, 2);
  });
});
