# AUTOMIND — AI ROI Calculator

Free browser-based calculator for estimating business automation ROI. / Бесплатный калькулятор окупаемости внедрения ИИ для бизнеса.

Website / Сайт: https://automind.kz/

## Run / Запуск

Download or clone this repository and open `index.html` in a browser. No account, API key, external dependencies or server required. Data remains in the browser.

Скачайте репозиторий и откройте `index.html`. Данные не отправляются на сервер. Интерфейс на русском и английском.

## Model / Методика

- Freed hours = monthly tasks × minutes saved per task × automation fraction / 60 − monthly review hours (can be negative).
- Capacity value = freed hours × hourly labor cost.
- Monthly cash benefit = positive capacity value × realizable cash fraction + negative capacity value − recurring costs.
- Payback = setup cost / monthly cash benefit when monthly benefit is positive.
- First-year cash ROI = (12 × monthly cash benefit − setup cost) / (setup cost + 12 × recurring cost), expressed as a percentage when total cost is positive.

Cash realization is an assumption: freed staff hours are not automatically cash savings. Results exclude taxes, discounting, implementation ramp-up, quality impacts and revenue effects. All monetary inputs use one currency (default KZT). Estimates are illustrative, not a guarantee.

## Tests

Run `node test.js` with Node.js installed. Tests cover positive savings, negative capacity, zero costs, zero savings and invalid input.

## Deployment

Optional: enable GitHub Pages from repository Settings → Pages → Deploy from a branch → main / root. Pages is not configured by these files.

