<p align="center"><img alt="AI distribution" src="assets/banner.svg" width="100%"></p>

<div align="center"><strong>Скилл для ИИ-агента: встраивает ваш продукт в Claude, ChatGPT и Perplexity.</strong></div>

## Зачем

|  | До | После |
|---|---|---|
| Как вас находят | Google → сайт → регистрация | «Claude, найди…» → ассистент сам вызывает ваш сервис |
| Что ИИ знает о вас | что успел прочитать, часто устаревшее | живые ответы из ваших данных со ссылкой на сайт |
| Где вы есть | нигде | MCP Registry, Claude, ChatGPT, Perplexity, Smithery… |
| Как понять, что работает | на глаз | таблица статусов и счётчик вызовов |

## 4 шага

1. **Читаемость.** Проверка `llms.txt`, файла robots.txt и Markdown-страниц.
2. **Вызываемость.** Сервер `/mcp`: 2–4 инструмента только для чтения, которые вызывают **уже существующий** код сайта.
3. **Каталоги.** Агент готовит заявки, а вы входите в аккаунты и говорите «да» перед каждой отправкой.
4. **Учёт.** Таблица `docs/AI_DISTRIBUTION.md` и повторная проверка после каждого выката.

## Установка

```bash
npx skills add getvibemoney/ai-distribution-skill
```

В Claude Code плагин ставится так: `/plugin marketplace add getvibemoney/ai-distribution-skill`.

Лицензия MIT. Пример работы: [GetVibeMoney](https://getvibemoney.com/?utm_source=github&utm_medium=readme&utm_campaign=ai-distribution).
