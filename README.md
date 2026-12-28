![HyperPanel · управление Hyper-V с Mac](https://raw.githubusercontent.com/ArtyomMedved/HyperPanel/main/media/hero.png)

<p align="center"><a href="https://artyommedved.github.io/HyperPanel/"><b>Документация</b></a>　·　<a href="https://artyommedved.github.io/HyperPanel/#trust">Проверить файл</a>　·　<a href="https://artyommedved.github.io/HyperPanel/#faq">Помощь</a>　·　<a href="https://artyommedved.github.io/HyperPanel/#activity">История звёзд ↗</a></p>

<p align="center"><a href="https://github.com/ArtyomMedved/HyperPanel/commits/main"><img alt="Последний коммит" src="https://img.shields.io/github/last-commit/ArtyomMedved/HyperPanel?style=flat-square&color=75e5ce&label=commit"></a> <a href="https://github.com/ArtyomMedved/HyperPanel/stargazers"><img alt="Звёзды GitHub" src="https://img.shields.io/github/stars/ArtyomMedved/HyperPanel?style=flat-square&color=ffd08b&label=stars"></a> <a href="https://github.com/ArtyomMedved/HyperPanel/issues"><img alt="Открытые вопросы" src="https://img.shields.io/github/issues/ArtyomMedved/HyperPanel?style=flat-square&color=8ab8fc&label=issues"></a></p>

Создайте ВМ на домашнем ПК, откройте консоль Ubuntu и проверьте свободную память с MacBook. Вычисления остаются на Windows. Для подключения оба компьютера должны быть в одной сети Tailscale под вашим аккаунтом.

<a href="https://github.com/ArtyomMedved/HyperPanel-Server/releases/download/v0.3.0-beta.2/HyperPanel-Server-0.3.0-beta.2-Setup.exe"><img width="49%" src="https://raw.githubusercontent.com/ArtyomMedved/HyperPanel/main/media/download-win.png" alt="Скачать сервер Windows"></a> <a href="https://github.com/ArtyomMedved/HyperPanel-Client/releases/download/v0.3.0-beta.1/HyperPanel-Client-0.3.0-beta.1-macOS-arm64.zip"><img width="49%" src="https://raw.githubusercontent.com/ArtyomMedved/HyperPanel/main/media/download-mac.png" alt="Скачать клиент macOS"></a>

| Что установить | Где установить | Версия |
| --- | --- | --- |
| **01　[HyperPanel-Server](https://github.com/ArtyomMedved/HyperPanel-Server)** | ПК с Windows 11 Pro x64 и Hyper-V | [β 2 · EXE](https://github.com/ArtyomMedved/HyperPanel-Server/releases/tag/v0.3.0-beta.2) |
| **02　[HyperPanel-Client](https://github.com/ArtyomMedved/HyperPanel-Client)** | Mac с чипом Apple | [β 1 · ZIP](https://github.com/ArtyomMedved/HyperPanel-Client/releases/tag/v0.3.0-beta.1) |

**Первый запуск**　Запустите мастер на Windows, задайте пароль и войдите в Tailscale. Перенесите адрес из окна мастера в приложение на Mac. [Пошаговая инструкция →](https://artyommedved.github.io/HyperPanel/#windows)

> Бета для тестового хоста. Сервер устанавливается только с нуля. EXE без подписи издателя, клиент без нотариализации Apple. [Права, ограничения и проверка SHA-256](https://artyommedved.github.io/HyperPanel/#trust)

## Панель в работе

![Подключение, нагрузка, список ВМ, хранилище и создание ВМ на демоданных](https://raw.githubusercontent.com/ArtyomMedved/HyperPanel/main/media/tour.gif)

[Мониторинг](https://raw.githubusercontent.com/ArtyomMedved/HyperPanel/main/media/host.png)　 /　 [Виртуальные машины](https://raw.githubusercontent.com/ArtyomMedved/HyperPanel/main/media/vms.png)　 /　 [Хранилище](https://raw.githubusercontent.com/ArtyomMedved/HyperPanel/main/media/storage.png)　 /　 [Создание ВМ](https://raw.githubusercontent.com/ArtyomMedved/HyperPanel/main/media/new.png)

## Что нового

**Сервер β 2**　Графический мастер устанавливает недостающие зависимости, проверяет их контрольные суммы и настраивает HTTPS. [Что внутри установщика ↗](https://github.com/ArtyomMedved/HyperPanel-Server/tree/main/installer)

**Клиент β 1**　Сохранение адреса сервера и запуск SSH из карточки ВМ. [Код приложения ↗](https://github.com/ArtyomMedved/HyperPanel-Client/tree/main/src)

Нашли ошибку? [Напишите о сервере](https://github.com/ArtyomMedved/HyperPanel-Server/issues/new) или [о клиенте](https://github.com/ArtyomMedved/HyperPanel-Client/issues/new). Укажите версии системы и приложения. Скройте адреса и пароли на снимках.
