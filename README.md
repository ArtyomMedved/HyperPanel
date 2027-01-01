![HyperPanel · управление Hyper-V с Windows и Mac](media/main-hero.png)

<p align="center"><a href="https://artyommedved.github.io/HyperPanel/"><b>Документация</b></a>　·　<a href="https://artyommedved.github.io/HyperPanel/#trust">Проверить файл</a>　·　<a href="https://artyommedved.github.io/HyperPanel/#faq">Помощь</a>　·　<a href="https://artyommedved.github.io/HyperPanel/#activity">История звёзд ↗</a></p>

<p align="center"><a href="https://github.com/ArtyomMedved/HyperPanel/commits/main"><img alt="Последний коммит" src="https://img.shields.io/github/last-commit/ArtyomMedved/HyperPanel?style=flat-square&color=75e5ce&label=commit"></a> <a href="https://github.com/ArtyomMedved/HyperPanel/stargazers"><img alt="Звёзды GitHub" src="https://img.shields.io/github/stars/ArtyomMedved/HyperPanel?style=flat-square&color=ffd08b&label=stars"></a> <a href="https://github.com/ArtyomMedved/HyperPanel/issues"><img alt="Открытые вопросы" src="https://img.shields.io/github/issues/ArtyomMedved/HyperPanel?style=flat-square&color=8ab8fc&label=issues"></a></p>

Создайте виртуальную машину на ПК с Hyper-V и управляйте ею с Windows или Mac через Tailscale.

## Что скачать

| Устройство | Что скачать | Версия |
| --- | --- | --- |
| ПК с Windows 11 Pro x64 для виртуальных машин | Сервер: [Setup.exe — новая установка](https://github.com/ArtyomMedved/HyperPanel-Server/releases/download/v0.3.0-beta.3.1/HyperPanel-Server-0.3.0-beta.3.1-Setup.exe) · [ZIP — обновление с beta.2](https://github.com/ArtyomMedved/HyperPanel-Server/releases/download/v0.3.0-beta.3.1/HyperPanel-Server-0.3.0-beta.3.1-Windows-x64.zip) | Server 0.3.0-beta.3.1 |
| Компьютер управления на Windows 11 x64 | [Клиент Windows x64 · ZIP](https://github.com/ArtyomMedved/HyperPanel-Client/releases/download/v0.3.0-beta.3/HyperPanel-Client-0.3.0-beta.3-Windows-x64.zip) | Client 0.3.0-beta.3 |
| Mac с чипом Apple Silicon | [Клиент macOS arm64 · ZIP](https://github.com/ArtyomMedved/HyperPanel-Client/releases/download/v0.3.0-beta.3/HyperPanel-Client-0.3.0-beta.3-macOS-arm64.zip) | Client 0.3.0-beta.3 |

Версии сервера и клиента публикуются отдельно: в этом руководстве сервер — 0.3.0-beta.3.1, клиенты — 0.3.0-beta.3. SHA-256 смотрите на страницах [релизов сервера](https://github.com/ArtyomMedved/HyperPanel-Server/releases) и [клиента](https://github.com/ArtyomMedved/HyperPanel-Client/releases).

## 1. Установите сервер на ПК с Hyper-V

<a href="https://github.com/ArtyomMedved/HyperPanel-Server/releases/download/v0.3.0-beta.3.1/HyperPanel-Server-0.3.0-beta.3.1-Setup.exe"><img width="50%" src="media/host-exe.png" alt="Установить сервер Windows"></a>

[HyperPanel-Server](https://github.com/ArtyomMedved/HyperPanel-Server)　·　[Настройка](https://artyommedved.github.io/HyperPanel/#windows)　·　[SHA-256](https://github.com/ArtyomMedved/HyperPanel-Server/releases/download/v0.3.0-beta.3.1/HyperPanel-Server-0.3.0-beta.3.1-Setup.exe.sha256)

[ZIP обновления с beta.2](https://github.com/ArtyomMedved/HyperPanel-Server/releases/download/v0.3.0-beta.3.1/HyperPanel-Server-0.3.0-beta.3.1-Windows-x64.zip) · [SHA-256 архива](https://github.com/ArtyomMedved/HyperPanel-Server/releases/download/v0.3.0-beta.3.1/HyperPanel-Server-0.3.0-beta.3.1-Windows-x64.zip.sha256) · [Порядок обновления и возврата](https://github.com/ArtyomMedved/HyperPanel-Server#readme)

## 2. Скачайте клиент для своего компьютера

<a href="https://github.com/ArtyomMedved/HyperPanel-Client/releases/download/v0.3.0-beta.3/HyperPanel-Client-0.3.0-beta.3-Windows-x64.zip"><img width="49%" src="media/pc-zip.png" alt="Клиент Windows"></a> <a href="https://github.com/ArtyomMedved/HyperPanel-Client/releases/download/v0.3.0-beta.3/HyperPanel-Client-0.3.0-beta.3-macOS-arm64.zip"><img width="49%" src="media/apple-zip.png" alt="Клиент macOS"></a>

[HyperPanel-Client](https://github.com/ArtyomMedved/HyperPanel-Client)　·　[Windows](https://artyommedved.github.io/HyperPanel/#pc)　·　[macOS](https://artyommedved.github.io/HyperPanel/#mac)　·　[Проверить загрузку](https://artyommedved.github.io/HyperPanel/#trust)

Войдите в один аккаунт Tailscale на обоих устройствах. Скопируйте адрес из мастера установки в клиент и введите пароль панели.

> Бета для тестового хоста. Для новой установки нужен EXE. Для перехода с beta.2 используйте отдельный ZIP. Сборки Windows без подписи издателя. У клиента macOS локальная подпись без нотариализации Apple.

## От обзора хоста до создания ВМ

![Обзор хоста, список ВМ и мастер создания машины в beta.3 на демонстрационных данных](media/tour.gif)

В демонстрации показаны вымышленные машины и примеры нагрузки. Выберите снимок, чтобы рассмотреть детали.

| Настройка | Управление | Наблюдение |
| --- | --- | --- |
| [Мастер сервера](media/setup-01.png) | [Виртуальные машины](media/vms.png) | [Обзор хоста](media/host.png) |
| [Подключение с Mac](media/start.png) | [Действия с ВМ](media/actions.png) | [История нагрузки](media/history.png) |
| [Процессор и память](media/resources.png) | [Создание ВМ](media/new.png) | [Хранилище и ISO](media/storage.png) |

[Пошаговая установка сервера](media/setup-guide.gif)

## Что нового

**Клиент для Windows β 3**　Портативная версия с WebView2. [Скачать и прочитать об ограничениях](https://github.com/ArtyomMedved/HyperPanel-Client/releases/tag/v0.3.0-beta.3)

**Сервер β 3.1**　Исправления агента рабочего стола и `uninstall.exe`. [Открыть релиз](https://github.com/ArtyomMedved/HyperPanel-Server/releases/tag/v0.3.0-beta.3.1) · [Установка](https://github.com/ArtyomMedved/HyperPanel-Server#readme)

**Клиент для macOS β 3**　Подключение с Mac на Apple Silicon. [Открыть релиз](https://github.com/ArtyomMedved/HyperPanel-Client/releases/tag/v0.3.0-beta.3)

Нашли ошибку? [Напишите о сервере](https://github.com/ArtyomMedved/HyperPanel-Server/issues/new) или [о клиенте](https://github.com/ArtyomMedved/HyperPanel-Client/issues/new). Укажите версии системы и приложения. Скройте адреса и пароли на снимках.

## Команда HyperPanel

- [ArtyomMedved](https://github.com/ArtyomMedved) — руководитель проекта, тестирование и оформление.
- [susan-martinez624](https://github.com/susan-martinez624) и [quartz-kestrel](https://github.com/quartz-kestrel) — разработчики.
