![HyperPanel ](https://raw.githubusercontent.com/ArtyomMedved/HyperPanel/main/media/cover.png)

**HyperPanel** позволяет с Mac создавать виртуальные машины на компьютере с Windows, следить за нагрузкой и открывать консоль. Оба компьютера должны быть подключены к [Tailscale](https://tailscale.com/download) под одной учётной записью.

<a href="https://github.com/ArtyomMedved/HyperPanel-Server/releases/download/v0.3.0-beta.1/HyperPanel-Server-0.3.0-beta.1-Windows-x64.zip"><img width="49%" src="https://raw.githubusercontent.com/ArtyomMedved/HyperPanel/main/media/win.png" alt="Скачать HyperPanel Server для Windows"></a> <a href="https://github.com/ArtyomMedved/HyperPanel-Client/releases/download/v0.3.0-beta.1/HyperPanel-Client-0.3.0-beta.1-macOS-arm64.zip"><img width="49%" src="https://raw.githubusercontent.com/ArtyomMedved/HyperPanel/main/media/mac.png" alt="Скачать HyperPanel Client для Mac"></a>

| С чего начать | Репозиторий и инструкция |
| --- | --- |
| **1. На Windows** установите сервер. После настройки он покажет адрес для подключения. | [HyperPanel-Server ↗](https://github.com/ArtyomMedved/HyperPanel-Server#readme) |
| **2. На Mac** откройте клиент, вставьте адрес и введите пароль панели. Если сервер уже настроен, скачайте только клиент. | [HyperPanel-Client ↗](https://github.com/ArtyomMedved/HyperPanel-Client#readme) |

**0.3.0-beta.1** · Для тестового хоста. Чистая установка Windows ещё не проверена полностью. Клиент без нотариализации Apple. [SHA-256 Windows](https://github.com/ArtyomMedved/HyperPanel-Server/releases/download/v0.3.0-beta.1/HyperPanel-Server-0.3.0-beta.1-Windows-x64.zip.sha256) · [SHA-256 Mac](https://github.com/ArtyomMedved/HyperPanel-Client/releases/download/v0.3.0-beta.1/HyperPanel-Client-0.3.0-beta.1-macOS-arm64.zip.sha256)

## Как выглядит панель

![Демонстрация HyperPanel](https://raw.githubusercontent.com/ArtyomMedved/HyperPanel/main/media/tour.gif)

[Скачать видео · MP4](https://raw.githubusercontent.com/ArtyomMedved/HyperPanel/main/media/tour.mp4)　·　Запись интерфейса с демонстрационными данными.

<details>
<summary>Открыть скриншоты в полном размере</summary>

**Адрес сервера**

![Адрес сервера](https://raw.githubusercontent.com/ArtyomMedved/HyperPanel/main/media/start.png)

**Мониторинг**

![Мониторинг](https://raw.githubusercontent.com/ArtyomMedved/HyperPanel/main/media/host.png)

**Виртуальные машины**

![Виртуальные машины](https://raw.githubusercontent.com/ArtyomMedved/HyperPanel/main/media/vms.png)

**Хранилище и ISO**

![Хранилище и ISO](https://raw.githubusercontent.com/ArtyomMedved/HyperPanel/main/media/storage.png)

**Создание ВМ**

![Создание ВМ](https://raw.githubusercontent.com/ArtyomMedved/HyperPanel/main/media/new.png)

</details>

## Частые вопросы

**Нужен ли Windows на Mac?** Нет. Виртуальные машины работают на отдельном ПК с Hyper-V. Mac служит пультом управления.

**Что делать, если сервер недоступен?** Проверьте, что ПК включён, на обоих устройствах активен Tailscale, а на сервере настроен Serve. Вставьте полное имя вида `atlas.example.ts.net` без пути и порта.

**Где сообщить о проблеме?** Откройте [обращение по клиенту](https://github.com/ArtyomMedved/HyperPanel-Client/issues/new) или [по серверу](https://github.com/ArtyomMedved/HyperPanel-Server/issues/new). Укажите версии системы и HyperPanel. Скройте адреса, пароли и личные данные.
