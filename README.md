# Node.js Test

A dependency-free Node.js project for testing a push to Forgejo.

Run the example with `node index.js` or pass a name with `node index.js Alex`.
Run the tests with `node --test`.

The project also provides `npm start` and `npm test` scripts.

## Локальный стенд Forgejo + Aikido

Корень стенда на Mac — `~/Documents/Codex/2026-12-08/rf`. Пути в таблице указаны относительно него.

| Компонент | Где работает и что хранит |
| --- | --- |
| [Forgejo](http://127.0.0.1:3000/adminalex/nodejs-test) | Локальный сервер на Mac, порт 3000 доступен только с этого компьютера. Настройки — `work/forgejo/instance/custom/conf/app.ini`, SQLite и Git-репозитории — `work/forgejo/instance/data/`. |
| Forgejo Runner | Фоновый процесс на том же Mac, рабочая папка `work/runner/`. Зарегистрирован для `adminalex/nodejs-test` с меткой `aikido-mac`. Выполняет задания прямо на Mac. |
| Aikido Local Scanner | Runner вызывает `/usr/local/bin/aikido-local-scanner` на время задания. Результаты отправляются в облачный workspace Aikido **f2xtest**, раздел **Repositories → nodejs-test**. |
| Рабочая копия | `outputs/nodejs-test/`. Тесты приложения запускаются командой `node --test`. |

### Когда запускается проверка

- **Push в main** запускает [.forgejo/workflows/aikido.yml](.forgejo/workflows/aikido.yml). Результаты видны в [Actions](http://127.0.0.1:3000/adminalex/nodejs-test/actions). Находки уровня Low и выше дают красный статус после push.
- **Открытие, обновление или повторное открытие PR в main** из ветки этого репозитория запускает [.forgejo/workflows/aikido-pr.yml](.forgejo/workflows/aikido-pr.yml). Сканер сравнивает коммиты. [Скрипт ревью](.forgejo/scripts/aikido-review.py) публикует замечания у изменённых строк, остальные — в сводке PR. Комментарии содержат ссылку на отчёт Aikido. [Пример в PR № 2](http://127.0.0.1:3000/adminalex/nodejs-test/pulls/2#issuecomment-11).
- **Ключ Aikido** для CI хранится в секрете репозитория `AIKIDO_API_KEY`. Для ручного запуска из zsh он загружается из `~/.config/aikido/env.zsh`.

### Запуск после перезагрузки Mac

Автозапуск не настроен. Выполните команды в двух отдельных вкладках Терминала и оставьте их открытыми.

**1. Forgejo**

```sh
cd ~/Documents/Codex/2026-12-08/rf
./work/forgejo/start
```

**2. Runner** — после открытия страницы Forgejo

```sh
cd ~/Documents/Codex/2026-12-08/rf/work/runner
env -u AIKIDO_API_KEY ./forgejo-runner/13.3.0/bin/forgejo-runner daemon
```
