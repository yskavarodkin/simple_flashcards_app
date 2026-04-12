# 🇵🇱 Polish Flashcards / Польские флеш-карточки

## EN

A web app for learning Polish words with Russian translations.

### Features

- Flashcards with flip animation
- Modes: Polish → Russian and Russian → Polish
- Add and remove words via web interface
- Export current word list as `words.json`
- Import words from a JSON file
- Search through word list
- Changes saved to localStorage
- Reset to default word set
- Score tracking (know / don't know)
- Shuffle cards
- Keyboard shortcuts: Space — flip, Arrow keys ← → — answer
- Responsive design for mobile

### Run

Any static server, for example:

```bash
npx serve .
```

or

```bash
python3 -m http.server 8000
```

#### Using Podman or Docker

Build the image:
```bash
podman build -t simple-flashcards-app .
# or
docker build -t simple-flashcards-app .
```

Run the container:
```bash
podman run -d -p 8080:80 --name flashcards simple-flashcards-app
# or
docker run -d -p 8080:80 --name flashcards simple-flashcards-app
```

Then open `http://localhost:8080` (or `http://localhost:8000` if you used python/npx server).

### Managing words

Via web interface: click "📝 Управление словами" button at the bottom of the page.

- Add new words with the input form
- Remove words with the ✕ button
- Search/filter the word list
- Export: download current words as `words.json`
- Import: load words from a JSON file
- Reset: restore the original word set

Or edit `words.json` directly:

```json
{ "pl": "Polish word", "ru": "Russian translation" }
```

### Tech

HTML, CSS, JavaScript — no dependencies.

---

## RU

Веб-приложение для изучения польских слов с переводом на русский язык.

### Возможности

- Флеш-карточки с анимацией переворота
- Режимы: польский → русский и русский → польский
- Добавление и удаление слов через веб-интерфейс
- Экспорт текущего списка слов в `words.json`
- Импорт слов из JSON-файла
- Поиск по списку слов
- Сохранение изменений в localStorage
- Сброс к начальному набору слов
- Подсчёт результатов (знаю / не знаю)
- Перемешивание карточек
- Горячие клавиши: пробел — перевернуть, стрелки ← → — ответить
- Адаптивный дизайн для мобильных устройств

### Запуск

Любой статический сервер, например:

```bash
npx serve .
```

или

```bash
python3 -m http.server 8000
```

#### Использование Podman или Docker

Соберите образ:
```bash
podman build -t simple-flashcards-app .
# или
docker build -t simple-flashcards-app .
```

Запустите контейнер:
```bash
podman run -d -p 8080:80 --name flashcards simple-flashcards-app
# или
docker run -d -p 8080:80 --name flashcards simple-flashcards-app
```

Затем откройте `http://localhost:8080` (или `http://localhost:8000`, если использовали python/npx сервер).

### Управление словами

Через веб-интерфейс: кнопка «📝 Управление словами» внизу страницы.

- Добавление новых слов через форму
- Удаление слов кнопкой ✕
- Поиск и фильтрация по списку
- Экспорт: скачать текущие слова как `words.json`
- Импорт: загрузить слова из JSON-файла
- Сброс: вернуть начальный набор слов

Или напрямую в `words.json`:

```json
{ "pl": "Польское слово", "ru": "Русский перевод" }
```

### Технологии

HTML, CSS, JavaScript — без зависимостей.
