# CODIM.ONLINE Course Catalogue — Telegram Mini App

A Telegram Mini App (WebApp) with the course catalogue of the CODIM.ONLINE online programming school for kids. It opens inside Telegram from the school's bot and adapts to the user's Telegram theme.

Live (GitHub Pages): https://prokhorzsk.github.io/codim-course-webapp/

## Features

- 22 courses grouped into tabs: **Hits**, **Preschoolers (5–7)**, **School students**, **All courses**
- Search by course name, age and skills
- Course card in a modal: description, programme, age, number of lessons, tariffs and prices
- Buttons for a free trial lesson, enrolment and contacting a manager
- Telegram WebApp SDK integration: `ready()`, `expand()`, theme colours mapped to CSS variables (light and dark mode)
- Works in a regular browser too — no build step, no dependencies

## Run locally

```bash
git clone https://github.com/prokhorzsk/codim-course-webapp.git
cd codim-course-webapp
python -m http.server 8080         # open http://localhost:8080
```

To open it inside Telegram, expose it over HTTPS (for example `ngrok http 8080`) and set the URL as the Mini App / menu button URL of your bot in @BotFather. A ready-made launcher bot is available in [mikonila.github.io/Telegram_apps/course_showcase](https://github.com/prokhorzsk/mikonila.github.io/tree/main/Telegram_apps/course_showcase).

## Structure

```
index.html        # layout, tabs, modal
styles.css        # Telegram-themed styles
app.js            # filters, search, modal, Telegram WebApp SDK
courses_data.js   # categories and course data (public catalogue of the school)
```
