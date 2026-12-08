# Генератор шуток

Веб-страница, которая показывает случайную шутку на английском по нажатию кнопки.

## Возможности

- кнопка «Новая шутка»: каждая загрузка даёт новую шутку из двух частей
- индикатор загрузки и сообщение, если шутку получить не удалось
- запасной сервис: если первый API недоступен, берётся второй

## Технологии

HTML, CSS, JavaScript (`fetch`, `async/await`).

## API

| Сервис | Адрес | Ключ |
|---|---|---|
| JokeAPI (основной) | `https://v2.jokeapi.dev/joke/Any?safe-mode&type=twopart` | не нужен |
| Official Joke API (запасной) | `https://official-joke-api.appspot.com/random_joke` | не нужен |

Метод GET, ответ в формате JSON. Поля шутки: `setup` и `delivery` (в запасном API `punchline`).

Пример запроса из кода:

```javascript
const res = await fetch("https://v2.jokeapi.dev/joke/Any?safe-mode&type=twopart");
const data = await res.json();
console.log(data.setup, data.delivery);
```

## Как запустить

1. Скачайте или клонируйте репозиторий.
2. Откройте файл `index.html` в браузере (двойной клик). Установка и сервер не нужны.
3. Нужен интернет: данные загружаются из API.

## Структура проекта

```
joke-app/
├── index.html   # разметка страницы
├── style.css    # оформление (в том числе телефонная версия)
└── script.js    # логика и запросы к API
```

## Адаптивность

Страница подстраивается под телефон (ширина до 600 px). Макеты компьютерной и мобильной версий сделаны в Figma: https://www.figma.com/design/ktfrxb2rELeSn1j6j7eDYu/Untitled?node-id=0-1&p=f&t=ymJzjm10gwAoOdrj-0
## Демо

Сайт: https://zaaarinaaa.github.io/Joke-generator/

## Автор

Зарина Разгуляева, группа SCA-25B, IT&Business College, Ala-Too International University.
