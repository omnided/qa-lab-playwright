# qa-lab-playwright

Автотести Playwright для навчального інтернет-магазину https://academybugs.com/ (ЛР 13–16, ІПЗ-4.02, Будніков А.О.).

- `tests/academybugs.spec.js` — тест-кейси TC-01…TC-04 та тест дефекту BUG-03 (позначений `test.fail`)
- `.github/workflows/playwright.yml` — запуск тестів у GitHub Actions при кожному push / pull request

```bash
npm install
npx playwright install --with-deps
npx playwright test
npx playwright show-report
```
