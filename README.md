# ultimatemusic.ae — React

Сайт Ultimate Music Service, перенесённый с WordPress/Elementor на React (Vite).
Все тексты, мета-заголовки и описания, картинки и видео взяты с ultimatemusic.ae без изменений.

## Стек

- React 18 + React Router 6, сборка Vite 5
- Пререндер: каждая страница собирается в готовый статический HTML (`dist/<путь>/index.html`)
  с `<title>`, description, canonical и OG-тегами — для SEO, затем React «оживляет» страницу в браузере
- Шрифты DM Sans и Rethink Sans лежат локально (`@fontsource-variable`), без Google Fonts

## Команды

```bash
npm install
npm run dev      # локальная разработка, http://localhost:5173
npm run build    # сборка в dist/ (+ 404.html и sitemap.xml)
npm run preview  # просмотр собранного сайта
```

## Где что менять

| Что | Файл |
| --- | --- |
| Тексты всех страниц | `src/content/pages.json` |
| Телефон, WhatsApp, e-mail, соцсети | `src/site.js` (`CONTACT`) |
| Меню | `src/site.js` (`NAV`) |
| Стили | `src/styles.css` |
| Картинки и видео | `public/uploads/…` (пути как на старом сайте) |

Страница описывается списком секций, секция — списком блоков (`heading`, `text`, `info`, `image`,
`button`, `faq`, `contact` и т.д.). Раскладка (картинка + текст, сетка карточек, шаги, колонки)
выбирается автоматически в `src/pages/Page.jsx` и `src/components/Blocks.jsx`.

## Формы

У статического сайта нет сервера, поэтому:
- «Let’s Discuss Your Project» собирает заполненные поля в сообщение и открывает WhatsApp +971 50 368 75 81;
- «Submit Complaints & Suggestions» открывает письмо на team@ultimatemusic.ae.

## Деплой (Cloudflare Pages)

- Build command: `npm run build`
- Build output directory: `dist`
- Node: 18+

URL-адреса совпадают со старым сайтом (`/about/`, `/services/av-production/` …), редиректы не нужны.
