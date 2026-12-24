
(() => {
    const pairs = [
        ['Выйти из Дзен','Exit Zen mode'],
        ['АВТОНОМНАЯ СТУДИЯ ТЕКСТА · ВИЗУАЛА · ЗВУКА','AUTONOMOUS TEXT · VISUAL · AUDIO STUDIO'],
        ['Уведомление об авторских правах','Copyright notice'],
        ['Код, структура, оригинальные элементы интерфейса, тексты, визуальные композиции, звуковые алгоритмы, обозначения и иные материалы сайта могут охраняться авторским правом, правами на товарные знаки и другими нормами об интеллектуальной собственности. Права на сторонние компоненты и материалы сохраняются за их соответствующими правообладателями.','The code, structure, original interface elements, text, visual compositions, audio algorithms, names, and other website materials may be protected by copyright, trademark law, and other intellectual property laws. Rights to third-party components and materials remain with their respective owners.'],
        ['Доступ к сайту не означает передачу исключительных прав и не предоставляет автоматического разрешения копировать, публиковать, продавать или распространять исходный код и материалы проекта. Использование допускается в пределах применимого законодательства, соответствующих лицензий и разрешений правообладателей.','Access to this website does not transfer exclusive rights or automatically grant permission to copy, publish, sell, or distribute the project source code and materials. Use is permitted only within applicable law, licenses, and rights-holder permissions.'],
        ['Права на собственные исходные материалы пользователя сохраняются за пользователем. Правовой режим сгенерированных результатов зависит от вклада человека, характера результата и законодательства применимой юрисдикции. Сходство между генерациями возможно; эксклюзивность и отсутствие совпадений не гарантируются.','Users retain the rights to their own source materials. The legal status of generated results depends on human contribution, the nature of the result, and the law of the applicable jurisdiction. Generated results may resemble one another; exclusivity and uniqueness are not guaranteed.'],
        ['Открыть полные условия авторских прав','Open the full copyright terms'],
        ['Я ознакомился с уведомлением и продолжу использование сайта с соблюдением применимых прав и лицензий.','I have read this notice and will use the website in accordance with applicable rights and licenses.'],
        ['ПОНЯТНО — ЗАПУСТИТЬ AEON CORE','UNDERSTOOD — LAUNCH AEON CORE'],
        ['Локальная генерация в браузере · Звук запускается после разрешённого действия пользователя','Local generation in your browser · Audio starts after a user-initiated action'],
        ['МУЗЫКА ОЖИДАЕТ ЗАПУСКА','MUSIC IS WAITING TO START'],
        ['ГРОМКОСТЬ','VOLUME'],
        ['Дзен','Zen'],
        ['Сейф','Vault'],
        ['Архив:','Archive:'],
        ['Перейти к основному содержанию','Skip to main content'],
        ['Ядро','Core'],
        ['Студия','Studio'],
        ['Архив','Archive'],
        ['Безопасность','Security'],
        ['Создать материал','Create material'],
        ['КОМАНДЫ','COMMANDS'],
        ['Пространство смыслов','A space for ideas'],
        ['Исследуйте идеи, создавайте визуальные композиции, формируйте материалы и сохраняйте результаты в личном архиве.','Explore ideas, create visual compositions, develop materials, and save your results to a personal archive.'],
        ['ЛОКАЛЬНЫЙ РЕЖИМ','LOCAL MODE'],
        ['ТЕКСТ · ОБРАЗ · ЗВУК','TEXT · IMAGE · SOUND'],
        ['Студия генерации','Creation studio'],
        ['Создавайте расширенные философские тексты и процедурные изображения прямо в браузере. Введённая тема обрабатывается локально и не отправляется во внешний ИИ-сервис.','Create extended philosophical texts and procedural images directly in your browser. Your topic is processed locally and is not sent to an external AI service.'],
        ['ЛОКАЛЬНЫЙ ДВИЖОК','LOCAL ENGINE'],
        ['ТЕМА ИЛИ КЛЮЧЕВАЯ ИДЕЯ','TOPIC OR KEY IDEA'],
        ['СТИЛЬ ТЕКСТА','WRITING STYLE'],
        ['Созерцательный','Contemplative'],
        ['Диалектический','Dialectical'],
        ['Экзистенциальный','Existential'],
        ['Аналитический','Analytical'],
        ['Поэтический','Poetic'],
        ['ОБЪЁМ ТЕКСТА','TEXT LENGTH'],
        ['Краткий','Short'],
        ['Развёрнутый','Expanded'],
        ['Большой трактат','Long-form essay'],
        ['СТИЛЬ ИЗОБРАЖЕНИЯ','IMAGE STYLE'],
        ['Орбитальная геометрия','Orbital geometry'],
        ['Фрактальная структура','Fractal structure'],
        ['Кибер-архитектура','Cyber architecture'],
        ['Органическая форма','Organic form'],
        ['Нейронная сеть','Neural network'],
        ['ДЕТАЛИЗАЦИЯ:','DETAIL:'],
        ['СОЗДАТЬ ТЕКСТ И ОБРАЗ','GENERATE TEXT AND IMAGE'],
        ['СЛУЧАЙНАЯ ТЕМА','RANDOM TOPIC'],
        ['НОВАЯ ВАРИАЦИЯ','NEW VARIATION'],
        ['ВЕРНУТЬ БАЗОВЫЙ РЕЖИМ','RESTORE DEFAULT MODE'],
        ['Смысловая композиция, геометрические формы и визуальные структуры создаются генеративным движком AEON CORE. Тема, направление, параметры композиции и уровень детализации формируют индивидуальную конфигурацию каждого результата. Обработка выполняется непосредственно в браузере.','Conceptual compositions, geometric forms, and visual structures are created by the AEON CORE generative engine. The topic, direction, composition settings, and detail level shape each result. Processing takes place directly in your browser.'],
        ['РЕЗУЛЬТАТ ГЕНЕРАЦИИ','GENERATION RESULT'],
        ['ОЖИДАНИЕ ЗАПРОСА','WAITING FOR INPUT'],
        ['СГЕНЕРИРОВАННЫЙ ТЕКСТ','GENERATED TEXT'],
        ['КОПИРОВАТЬ ТЕКСТ','COPY TEXT'],
        ['СОХРАНИТЬ ИЗОБРАЖЕНИЕ','SAVE IMAGE'],
        ['СОХРАНИТЬ В СЕЙФ','SAVE TO VAULT'],
        ['Синтезированная Память','Generated memory'],
        ['Шифрование Сейфа','Vault encryption'],
        ['Экспорт Шифр-Сейфа','Export encrypted vault'],
        ['Экспорт JSON','Export JSON'],
        ['Экспорт Трактата (MD)','Export essay (MD)'],
        ['Импорт','Import'],
        ['Стереть всё','Delete all'],
        ['Центр безопасности','Security center'],
        ['Центр управления защитой данных: криптографическое хранилище, контроль доступа, локальная обработка, проверка импортируемых файлов и рекомендации по безопасному размещению.','Data protection center: encrypted storage, access controls, local processing, import validation, and deployment guidance.'],
        ['ОБНОВИТЬ ПРОВЕРКУ','REFRESH CHECK'],
        ['01 / КРИПТОГРАФИЯ','01 / CRYPTOGRAPHY'],
        ['Шифрование локального архива','Local archive encryption'],
        ['Для защищённого режима данные архива шифруются алгоритмом AES-256-GCM. Ключ выводится из мастер-пароля с помощью PBKDF2-SHA-512 и индивидуальной случайной соли. Для каждого зашифрованного контейнера применяется отдельный 96-битный вектор инициализации (IV). Режим GCM одновременно обеспечивает конфиденциальность и проверку целостности при расшифровке.','In protected mode, archive data is encrypted with AES-256-GCM. The key is derived from the master password using PBKDF2-SHA-512 and a unique random salt. Each encrypted container uses a separate 96-bit initialization vector (IV). GCM provides confidentiality and integrity verification during decryption.'],
        ['Используйте уникальный мастер-пароль длиной от 12 символов и храните резервную копию контейнера отдельно от основного устройства. Без исходного пароля расшифровка защищённого архива невозможна.','Use a unique master password of at least 12 characters and keep a backup of the container separate from your primary device. The protected archive cannot be decrypted without the original password.'],
        ['02 / ПРИВАТНОСТЬ','02 / PRIVACY'],
        ['Локальная обработка и хранение','Local processing and storage'],
        ['Генерация текстовых структур, геометрических изображений и музыкальных последовательностей выполняется в браузере. Пользовательские темы и содержимое локального архива не требуют отправки на внешний генеративный сервер. Для интерфейса используются встроенные и системные ресурсы.','Text structures, geometric images, and musical sequences are generated in the browser. User topics and local archive contents do not need to be sent to an external generation server. The interface uses built-in and system resources.'],
        ['Архив хранится в браузерном профиле на устройстве. Очистка данных сайта, сброс профиля или удаление браузера может привести к потере записей, поэтому рекомендуется регулярно создавать резервные копии и проверять возможность их восстановления.','The archive is stored in the browser profile on this device. Clearing site data, resetting the profile, or removing the browser may cause data loss. Create backups regularly and verify that they can be restored.'],
        ['03 / ДОСТУП','03 / ACCESS'],
        ['Мастер-пароль и управление сессией','Master password and session management'],
        ['Мастер-пароль отделяет доступ к архиву от обычного просмотра сайта. Автоматическая блокировка закрывает доступ к сохранённым материалам после установленного периода бездействия. Защита попыток ввода снижает риск многократного подбора пароля через интерфейс.','The master password separates archive access from ordinary website browsing. Automatic locking closes access to saved material after a configured period of inactivity. Attempt controls reduce repeated password-guessing through the interface.'],
        ['Для повседневной защиты блокируйте сейф перед передачей устройства другому человеку, не сохраняйте мастер-пароль в общедоступных местах и завершайте работу с доверенными устройствами.','For everyday protection, lock the vault before handing your device to someone else, do not store the master password in public places, and sign out on shared devices.'],
        ['04 / ЦЕЛОСТНОСТЬ','04 / INTEGRITY'],
        ['Проверка контейнеров и импортируемых данных','Container and import validation'],
        ['Аутентификационный тег AES-GCM позволяет обнаружить изменение зашифрованного содержимого до его использования. Импортируемые файлы ограничиваются по размеру и проверяются по допустимому формату и структуре данных.','The AES-GCM authentication tag can detect changes to encrypted content before it is used. Imported files are size-limited and checked for an accepted format and data structure.'],
        ['Идентификаторы SIG и URI используются для маркировки и адресации смысловых блоков внутри приложения. Для независимого подтверждения авторства или времени публикации используйте внешний сервис электронной подписи или доверенную службу временных меток.','SIG and URI identifiers label and address idea blocks inside the application. For independent proof of authorship or publication time, use an external digital-signature service or a trusted timestamping service.'],
        ['05 / СЕРВЕР И СЕТЬ','05 / SERVER AND NETWORK'],
        ['Безопасная публикация','Website deployment'],
        ['При размещении сайта используйте HTTPS и настройте защитные HTTP-заголовки на стороне хостинга: Content-Security-Policy, X-Content-Type-Options: nosniff, Referrer-Policy и Permissions-Policy. Директива frame-ancestors задаётся через HTTP-заголовок CSP.','When hosting the website, use HTTPS and configure HTTP response headers at the hosting layer: Content-Security-Policy, X-Content-Type-Options: nosniff, Referrer-Policy, and Permissions-Policy. The frame-ancestors directive must be set through the CSP HTTP response header.'],
        ['Для усиленной политики CSP следует вынести встроенные обработчики событий и скрипты в отдельные файлы либо применять nonce/hash. Регулярно обновляйте серверное окружение и проверяйте происхождение подключаемых компонентов.','For a stricter CSP, move inline event handlers and scripts into separate files or use nonces and hashes. Keep the hosting environment up to date and verify the origin of included components.'],
        ['06 / ЭКСПЛУАТАЦИЯ','06 / OPERATION'],
        ['Практика защиты устройства','Device protection practices'],
        ['Используйте актуальную версию браузера и операционной системы, устанавливайте расширения только из доверенных источников, включайте блокировку экрана и не открывайте архив на общедоступных устройствах. Храните резервные копии в отдельном защищённом месте.','Use an up-to-date browser and operating system, install extensions only from trusted sources, enable screen locking, and do not open your archive on public devices. Keep backups in a separate protected location.'],
        ['Во время разблокированной сессии содержимое, необходимое для отображения, доступно работающей вкладке. Поэтому безопасность устройства, браузера и активной сессии является частью общей защиты данных.','During an unlocked session, the content needed for display is available to the active browser tab. Device, browser, and session security therefore remain part of overall data protection.'],
        ['AEON CORE SECURITY • AES-256-GCM • PBKDF2-SHA-512 • ЛОКАЛЬНАЯ ОБРАБОТКА • КОНТРОЛЬ ДОСТУПА И ЦЕЛОСТНОСТИ','AEON CORE • LOCAL PROCESSING • ACCESS AND INTEGRITY CONTROLS'],
        ['Сейф AES-256','AES-256 Vault'],
        ['Конфиденциальность','Privacy'],
        ['Защита от воровства','Anti-theft'],
        ['Условия Использования','Terms of Use'],
        ['Декларация ИИ','AI Declaration'],
        ['Авторские Права','Copyright'],
        ['Отказ от ответственности','Disclaimer'],
        ['Быстрые команды','Quick commands'],
        ['Переходы, генерация и управление сайтом в одном компактном меню.','Navigation, generation, and website controls in one compact menu.'],
        ['выбор','select'],
        ['открыть','open'],
        ['закрыть','close'],
        ['Дополнительные инструменты','Additional tools'],
        ['Генератор структуры · редактор · личные заметки','Outlines · text editor · personal notes'],
        ['ГЕНЕРАТОР','GENERATOR'],
        ['РЕДАКТОР','EDITOR'],
        ['ЗАМЕТКИ','NOTES'],
        ['ТЕМА ИЛИ ИДЕЯ','TOPIC OR IDEA'],
        ['ФОРМАТ СТРУКТУРЫ','OUTLINE FORMAT'],
        ['Эссе','Essay'],
        ['Исследование','Research'],
        ['Проект','Project'],
        ['Статья','Article'],
        ['Презентация','Presentation'],
        ['СОЗДАТЬ ПЛАН','CREATE OUTLINE'],
        ['СФОРМИРОВАТЬ ТЕЗИСЫ','GENERATE KEY POINTS'],
        ['СОЗДАТЬ ВОПРОСЫ','GENERATE QUESTIONS'],
        ['СОХРАНИТЬ РЕЗУЛЬТАТ В ЗАМЕТКИ','SAVE RESULT TO NOTES'],
        ['РЕЗУЛЬТАТ — МОЖНО РЕДАКТИРОВАТЬ','RESULT — EDITABLE'],
        ['КОПИРОВАТЬ РЕЗУЛЬТАТ','COPY RESULT'],
        ['СКАЧАТЬ TXT','DOWNLOAD TXT'],
        ['ТЕКСТ ДЛЯ ОБРАБОТКИ','TEXT TO EDIT'],
        ['0 слов','0 words'],
        ['0 символов','0 characters'],
        ['0 мин. чтения','0 min read'],
        ['УБРАТЬ ЛИШНИЕ ПРОБЕЛЫ','TRIM EXTRA SPACES'],
        ['НОРМАЛИЗОВАТЬ АБЗАЦЫ','NORMALIZE PARAGRAPHS'],
        ['ВЕРХНИЙ РЕГИСТР','UPPERCASE'],
        ['нижний регистр','lowercase'],
        ['Обычный регистр','Sentence case'],
        ['ОЧИСТИТЬ','CLEAR'],
        ['КОПИРОВАТЬ','COPY'],
        ['ПОИСК ПО ЗАМЕТКАМ','SEARCH NOTES'],
        ['НОВАЯ ЗАМЕТКА','NEW NOTE'],
        ['ЭКСПОРТ JSON','EXPORT JSON'],
        ['ИМПОРТ JSON','IMPORT JSON'],
        ['Заметок пока нет.','No notes yet.'],
        ['НАЗВАНИЕ','TITLE'],
        ['СОДЕРЖАНИЕ','CONTENT'],
        ['СОХРАНИТЬ','SAVE'],
        ['УДАЛИТЬ','DELETE'],
        ['Личные заметки хранятся в браузере на этом устройстве','Personal notes are stored in this browser on this device'],
        ['ПРОВЕРКА СЕТИ','NETWORK STATUS'],
        ['КОНЦЕПТУАЛЬНЫЙ КОНТЕКСТ','CONCEPTUAL CONTEXT'],
        ['ПОНЯТИЙНАЯ РАМКА','CONCEPTUAL FRAMEWORK'],
        ['ГЛАВНОЕ НАПРЯЖЕНИЕ','CENTRAL TENSION'],
        ['ПРИМЕР ИЗ ОПЫТА','EXPERIENCE EXAMPLE'],
        ['СМЫСЛ ВИЗУАЛЬНОГО ОБРАЗА','MEANING OF THE VISUAL'],
        ['ВОПРОС ДЛЯ РАЗМЫШЛЕНИЯ','QUESTION FOR REFLECTION'],
        ['ГРАНИЦЫ ИНТЕРПРЕТАЦИИ','LIMITS OF INTERPRETATION'],
        ['КРАТКАЯ СТРУКТУРА','QUICK OVERVIEW'],
        ['Основные идеи текущего блока','Main ideas in this block'],
        ['Нет отдельного фрагмента для этого раздела.','There is no separate excerpt for this section.'],
        ['Сводка составлена из текущего материала AEON CORE','Summary generated from the current AEON CORE material'],
        ['КОПИРОВАТЬ СВОДКУ','COPY SUMMARY'],
        ['Сейф Зашифрован (AES-256-GCM)','Vault encrypted (AES-256-GCM)'],
        ['Сохранённые философские блоки защищены мастер-паролем и ключом PBKDF2-SHA512. Введите ключ доступа для расшифровки.','Saved idea blocks are protected by a master password and a PBKDF2-SHA512-derived key. Enter the access key to decrypt them.'],
        ['Расшифровать Сейф','Unlock vault'],
        ['Сбросить Сейф','Reset vault'],
        ['Пустота','Empty'],
        ['Сохраните смысловой блок или импортируйте резервную копию в локальную память.','Save an idea block or import a backup into local storage.'],
        ['Нет совпадений','No matches'],
        ['Ссылка','Link'],
        ['Удалить','Delete'],
        ['Композиционный принцип','Compositional principle'],
        ['Символический слой','Symbolic layer'],
        ['Тематическая связь','Thematic connection'],
        ['Как читать изображение','How to read the image'],
        ['Начните с центральной формы, затем проследите за повторениями, разрывами и линиями, которые связывают отдельные части. Так раскрывается движение от исходной идеи к её внутренним противоречиям.','Start with the central form, then follow the repetitions, breaks, and lines that connect separate parts. This reveals how the initial idea moves toward its internal tensions.'],
        ['ПЕРСОНАЛЬНЫЕ ИНСТРУМЕНТЫ','PERSONAL TOOLS'],
        ['Чтение и работа с материалом','Reading and working with material'],
        ['МЕНЬШЕ','LESS'],
        ['БОЛЬШЕ','MORE'],
        ['СБРОС','RESET'],
        ['СЛУШАТЬ','LISTEN'],
        ['ФОКУС','FOCUS'],
        ['ЗАМЕТКА К ТЕКУЩЕМУ БЛОКУ','NOTE FOR THIS BLOCK'],
        ['СОХРАНЯЕТСЯ ЛОКАЛЬНО, БЕЗ ШИФРОВАНИЯ','SAVED LOCALLY WITHOUT ENCRYPTION'],
        ['Заметка привязана к ID текущего блока.','This note is linked to the current block ID.'],
        ['ОЧИСТИТЬ','CLEAR'],
        ['СИСТЕМНЫЙ АНАЛИЗ КОНТЕКСТА:','SYSTEM CONTEXT ANALYSIS:'],
        ['ДИАЛЕКТИЧЕСКАЯ ТРИАДА:','DIALECTICAL TRIAD:'],
        ['ФЕНОМЕНОЛОГИЧЕСКИЙ СРЕЗ:','PHENOMENOLOGICAL VIEW:'],
        ['Следующая итерация','Next iteration'],
        ['Внутренняя маркировка','Internal label'],
        ['Чтение материала','Reading view'],
        ['Паспорт смыслового блока','Idea block summary'],
        ['ОЖИДАНИЕ БЛОКА','WAITING FOR A BLOCK'],
        ['Тематическое направление','Topic area'],
        ['Слова','Words'],
        ['Чтение','Reading time'],
        ['ID блока','Block ID'],
        ['КОПИРОВАТЬ ПАСПОРТ','COPY SUMMARY'],
        ['ИНСТРУМЕНТЫ ЧТЕНИЯ','READING TOOLS'],
        ['НОВЫЙ ВОПРОС','NEW QUESTION'],
        ['ФИЛОСОФИЯ','PHILOSOPHY'],
        ['МЕДИЦИНА','MEDICINE'],
        ['НАУКА','SCIENCE'],
        ['ПСИХОЛОГИЯ','PSYCHOLOGY'],
        ['ТЕХНОЛОГИИ','TECHNOLOGY'],
        ['ИСТОРИЯ','HISTORY'],
        ['ЭКОЛОГИЯ','ECOLOGY'],
        ['Сначала новые','Newest first'],
        ['Сначала старые','Oldest first'],
        ['Ключевые понятия','Key concepts'],
        ['Открыть основные инструменты','Open main tools'],
        ['Внешний мониторинг доступности узла:','External node availability check:'],
        ['Статус не является аудитом безопасности.','This status is not a security audit.'],
        ['Для полной защиты при публикации дополнительно настройте HTTP security headers на сервере.','For deployment, configure HTTP security headers at the hosting layer as an additional measure.'],
        ['Материал создан','Material created'],
        ['Проверка локальной конфигурации обновлена','Local configuration check refreshed'],
        ['Введите тему для генерации','Enter a topic to generate content'],
        ['Введите тему или выберите случайную','Enter a topic or choose a random one'],
        ['Сначала создайте изображение','Generate an image first'],
        ['Не удалось подготовить PNG','Could not prepare the PNG'],
        ['Процедурное изображение сохранено в PNG','Procedural image saved as PNG'],
        ['Сначала создайте текст','Generate text first'],
        ['Текст студии скопирован','Studio text copied'],
        ['Сначала создайте студийный блок','Create a studio block first'],
        ['БАЗОВЫЙ РЕЖИМ','DEFAULT MODE'],
        ['БАЗОВЫЙ ДВИЖОК ГОТОВ','BASE ENGINE READY'],
        ['Текст скопирован с цифровой подписью ядра','Text copied with the core signature'],
        ['Локальный сейф очищен','Local vault cleared'],
        ['Браузер не разрешил очистить локальное хранилище','The browser did not allow local storage to be cleared'],
        ['Сначала откройте сейф','Unlock the vault first'],
        ['Архив пуст','The archive is empty'],
        ['Файл зашифрован. Введите пароль, который задавали при экспорте:','This file is encrypted. Enter the password used during export:'],
        ['Не удалось прочитать выбранный файл','Could not read the selected file'],
        ['Экспорт не выполнен: Web Crypto недоступен','Export failed: Web Crypto is unavailable'],
        ['Зашифрованный контейнер .AEON экспортирован','Encrypted .AEON container exported'],
        ['Архив JSON экспортирован','JSON archive exported'],
        ['Трактат сохранён в Markdown (.MD)','Essay exported as Markdown (.MD)'],
        ['Открыть ядро','Open core'],
        ['Открыть студию','Open studio'],
        ['Открыть архив','Open archive'],
        ['Открыть безопасность','Open security'],
        ['Создать новый смысл','Generate a new idea'],
        ['Включить или остановить авто-синтез','Toggle auto-generation'],
        ['Переключить музыку','Toggle music'],
        ['Переключить Дзен-режим','Toggle Zen mode'],
        ['Открыть сейф','Open vault'],
        ['Экспортировать настройки','Export settings'],
        ['Импортировать настройки','Import settings'],
        ['Открыть режим чтения','Open reading view'],
        ['Найти команду или раздел…','Find a command or section…'],
        ['Поиск команд','Search commands'],
        ['Список команд','Command list'],
        ['Команды не найдены. Попробуйте другое название.','No commands found. Try a different search.'],
        ['Горячие клавиши','Keyboard shortcuts'],
        ['Палитра команд','Command palette'],
        ['Следующий синтез','Next generation'],
        ['Предыдущий блок','Previous block'],
        ['Дзен-режим','Zen mode'],
        ['Сохранить блок','Save block'],
        ['Скопировать ссылку','Copy link'],
        ['Закрыть окно','Close window'],
        ['Клавиши','Shortcuts'],
        ['Открыть дополнительные инструменты','Open additional tools'],
        ['ПРОВЕРКА ИСТОЧНИКОВ:','SOURCE CHECK:'],
        ['ПРЕДМЕТНЫЙ КОНТЕКСТ','SUBJECT CONTEXT'],
        ['МЕТОД И АНАЛИЗ','METHOD AND ANALYSIS'],
        ['ПРИМЕР ИЗ ПРАКТИКИ','PRACTICAL EXAMPLE'],
        ['ВОПРОС ДЛЯ ПРОВЕРКИ ПОНИМАНИЯ','COMPREHENSION CHECK'],
        ['ГРАНИЦЫ И ОГРАНИЧЕНИЯ','LIMITS AND CONSTRAINTS'],
        ['ПОЛНЫЙ СГЕНЕРИРОВАННЫЙ МАТЕРИАЛ','FULL GENERATED MATERIAL'],
        ['ДОПОЛНИТЕЛЬНЫЙ КОНТЕКСТ ИЛИ МАТЕРИАЛЫ','ADDITIONAL CONTEXT OR MATERIAL'],
        ['ОБЛАСТЬ ТЕМЫ','TOPIC AREA'],
        ['ДЛЯ КОГО ТЕКСТ','TARGET AUDIENCE'],
        ['ЦЕЛЬ МАТЕРИАЛА','PURPOSE'],
        ['Широкая аудитория','General audience'],
        ['Начальный уровень','Beginner level'],
        ['Учащийся / студент','Learner / student'],
        ['Профильный читатель','Specialist reader'],
        ['Профессиональный формат','Professional format'],
        ['Понятно объяснить','Explain clearly'],
        ['Изучить тему','Study the topic'],
        ['Разобрать исследование','Analyze research'],
        ['Практическое применение','Practical application'],
        ['Сравнить подходы','Compare approaches'],
        ['Подготовить доклад','Prepare a report'],
        ['Составить план действий','Create an action plan'],
        ['Определить по теме','Choose based on topic'],
        ['Философия','Philosophy'],
        ['Медицина и здоровье','Medicine and health'],
        ['Наука и исследования','Science and research'],
        ['Технологии и IT','Technology and IT'],
        ['Бизнес и управление','Business and management'],
        ['Финансы и экономика','Finance and economics'],
        ['Право и регулирование','Law and regulation'],
        ['Общество и социология','Society and sociology'],
        ['Экология и климат','Ecology and climate'],
        ['Искусство и дизайн','Art and design'],
        ['Культура и язык','Culture and language'],
        ['Путешествия и география','Travel and geography'],
        ['Спорт и движение','Sport and movement'],
        ['Кулинария и питание','Cooking and nutrition'],
        ['Природа и биология','Nature and biology'],
        ['Инженерия и производство','Engineering and manufacturing'],
        ['Сельское хозяйство','Agriculture'],
        ['Религия и религиоведение','Religion studies'],
        ['Повседневная жизнь','Everyday life'],
        ['Универсальная тема','General topic'],
        ['Понятное объяснение','Clear explanation'],
        ['Академический','Academic'],
        ['Практический','Practical'],
        ['Исследовательский обзор','Research overview'],
        ['Научно-популярный','Popular science'],
        ['Структурированный доклад','Structured report'],
        ['Статья / объяснение','Article / explanation'],
        ['Доклад / отчёт','Report'],
        ['Учебный материал','Learning material'],
        ['Практическое руководство','Practical guide'],
        ['Вопросы и ответы','Questions and answers'],
        ['Чек-лист','Checklist'],
        ['План презентации','Presentation outline'],
        ['AEON CORE — Автономный процедурный синтезатор философских смыслов, диалектических триад и генеративного искусства с многоуровневым шифрованием данных.','AEON CORE — an autonomous procedural studio for ideas, dialectical structures, and generative art.'],
        ['Автономная матрица философских смыслов и генеративного искусства. Многоуровневое шифрование памяти и защита авторства.','An autonomous space for ideas and generative art, with local encrypted memory.'],
        ['Например: свобода в цифровом мире','For example: freedom in a digital world'],
        ['Здесь появится созданный философский трактат...','Your generated essay will appear here...'],
        ['Поиск по смыслам, школам, авторам, архетипам или ID...','Search by idea, school, author, archetype, or ID...'],
        ['Скопировать прямую ссылку','Copy direct link'],
        ['Предыдущий блок (←)','Previous block (←)'],
        ['Синтезировать новый смысл (→ / Пробел)','Generate a new idea (→ / Space)'],
        ['Сохранить в шифрованный сейф (S)','Save to encrypted vault (S)'],
        ['Скопировать уникальную ссылку (L)','Copy unique link (L)'],
        ['Скопировать весь трактат с подписью','Copy the full essay with signature'],
        ['Скачать подписанный постер PNG','Download signed PNG poster'],
        ['Поделиться ссылкой','Share link'],
        ['Показать краткую сводку тезисов','Show a brief thesis summary'],
        ['Инструменты чтения, озвучивание и заметки','Reading tools, speech, and notes'],
        ['Инструменты чтения и заметки','Reading and notes tools'],
        ['Закрыть инструменты','Close tools'],
        ['Уменьшить размер текста','Decrease text size'],
        ['Увеличить размер текста','Increase text size'],
        ['Вернуть исходный размер текста','Reset text size'],
        ['Озвучить основной материал','Read the main text aloud'],
        ['Скрыть визуальную колонку для сосредоточенного чтения','Hide the visual column for focused reading'],
        ['Запишите собственную мысль, вопрос или вывод к этому материалу…','Write your own thought, question, or conclusion about this material…'],
        ['Введите пароль сейфа...','Enter vault password...'],
        ['Введите мастер-пароль...','Enter master password...'],
        ['Новый мастер-пароль (минимум 12 символов)...','New master password (at least 12 characters)...'],
        ['Добавьте исходные данные, формулировки, ограничения или ссылки, которые нужно учесть. Введённый материал не проверяется автоматически.','Add source data, wording, constraints, or links to consider. The supplied material is not automatically verified.'],
        ['Закрыть режим чтения','Close reading view'],
        ['Например: будущее искусственного интеллекта','For example: the future of artificial intelligence'],
        ['Здесь появится план, тезисы или вопросы.','Your outline, key points, or questions will appear here.'],
        ['Вставьте или напишите текст для обработки...','Paste or write text to edit...'],
        ['Название или текст...','Title or text...'],
        ['Название заметки','Note title'],
        ['Ваши мысли, планы и идеи...','Your thoughts, plans, and ideas...'],
        ['Синтезировать новый смысловой блок','Generate a new idea block'],
        ['Управление шифрованием AES-256 и защитой хранилища','Manage AES-256 encryption and protected storage'],
        ['Авто-синтез (9 сек)','Auto-generation (9 sec)'],
        ['Включить или приостановить генеративную музыку','Enable or pause generative music'],
        ['Переключить генеративную музыку','Toggle generative music'],
        ['Настройки громкости музыки','Music volume settings'],
        ['Громкость генеративной музыки','Generative music volume'],
        ['Дзен-режим (Z)','Zen mode (Z)'],
        ['Сейф и многоуровневое шифрование','Vault and layered encryption'],
        ['Основная навигация','Main navigation'],
        ['AEON CORE — к началу','AEON CORE — home'],
        ['Генеративное ядро','Generative core'],
        ['Вернуться наверх','Back to top'],
        ['Закрыть сводку','Close summary'],
        ['Открыть полные условия авторских прав','Open the full copyright terms'],
        ['КОМАНДА','COMMAND'],
        ['НАВИГАЦИЯ','NAVIGATION'],
        ['ЯДРО','CORE'],
        ['ЗВУК И ВИД','AUDIO AND DISPLAY'],
        ['БЕЗОПАСНОСТЬ','SECURITY'],
        ['ПРОФИЛЬ','PROFILE'],
        ['ЧТЕНИЕ','READING'],
        ['Нет совпадений','No matches'],
        ['По запросу «','For the search “'],
        ['» в локальной памяти ничего не найдено.','” no results were found in local memory.'],
        ['Сначала сохраните','Save first'],
        ['Локальное хранилище недоступно','Local storage is unavailable'],
        ['Не удалось сохранить заметки: память браузера недоступна','Could not save notes: browser storage is unavailable'],
        ['Заметка сохранена на этом устройстве','Note saved on this device'],
        ['Заметка удалена','Note deleted'],
        ['По запросу ничего не найдено.','No results match your search.'],
        ['Импортировано заметок: ','Notes imported: '],
        ['Не удалось импортировать файл: ','Could not import file: '],
        ['Сначала добавьте текст','Add some text first'],
        ['Текст скопирован','Text copied'],
        ['Не удалось скопировать текст','Could not copy the text'],
        ['Локальная память заполнена или недоступна','Local storage is full or unavailable'],
        ['ОБНОВИТЬ ПРОВЕРКУ','REFRESH CHECK'],
        ['Сейф заблокирован','Vault locked'],
        ['Мастер-пароль установлен','Master password set'],
        ['Не удалось открыть локальный архив: данные повреждены или браузер ограничил хранилище','Could not open the local archive: data may be damaged or browser storage may be restricted'],
        ['⚠ ВНИМАНИЕ: Обнаружена попытка модификации хранилища','⚠ WARNING: A storage modification attempt was detected'],
        ['Пароль сейфа должен содержать минимум 4 символа','The vault password must contain at least 4 characters'],
        ['Мастер-пароль установлен • Сейф зашифрован AES-256-GCM','Master password set • Vault encrypted with AES-256-GCM'],
        ['Не удалось зашифровать сейф: требуется браузер с поддержкой Web Crypto','Could not encrypt the vault: a browser with Web Crypto support is required'],
        ['Введите мастер-пароль','Enter the master password'],
        ['Неверный мастер-пароль или повреждённый файл сейфа','Incorrect master password or damaged vault file'],
        ['Сначала расшифруйте сейф паролем','Decrypt the vault with your password first'],
        ['Сначала установите мастер-пароль','Set a master password first'],
        ['Сейф заблокирован • Данные скрыты до ввода пароля','Vault locked • Data is hidden until the password is entered'],
        ['Браузер запретил копирование — выделите и скопируйте текст вручную','The browser blocked copying — select and copy the text manually'],
        ['Весь философский трактат и ссылка скопированы','The full essay and link were copied'],
        ['Сначала создайте смысловой блок','Generate an idea block first'],
        ['Ссылка передана в меню общего доступа','Link sent to the system share menu'],
        ['Краткая сводка скопирована','Summary copied'],
        ['Ссылка скопирована','Link copied'],
        ['Сначала откройте сейф','Unlock the vault first'],
        ['Импорт не выполнен','Import failed'],
        ['Форматирование завершено','Formatting complete'],
        ['Автосохранение редактора','Editor autosave'],
        ['Мастер-пароль и управление сессией','Master password and session management'],
        ['Многоуровневый Крипто-Сейф (AES-256-GCM + PBKDF2-SHA512)','Layered encrypted vault (AES-256-GCM + PBKDF2-SHA512)'],
        ['Политика Конфиденциальности (Zero-Tracking Architecture)','Privacy policy (zero-tracking architecture)'],
        ['Протокол Защиты от Воровства (Anti-Theft & Integrity)','Anti-theft and integrity policy'],
        ['Условия Использования (Terms of Service)','Terms of Service'],
        ['Декларация Искусственного Интеллекта','Artificial Intelligence Declaration'],
        ['Авторские Права (Copyright & Integrity)','Copyright and integrity'],
        ['Отказ от ответственности (Disclaimer)','Disclaimer'],
        ['Реклама и SEO Оптимизация','Advertising and SEO'],
        ['Общие положения','General provisions'],
        ['Назначение сервиса','Service purpose'],
        ['Локальная архитектура без трекинга:','Local architecture without tracking:'],
        ['Автоматическое шифрование хранилища:','Automatic storage encryption:'],
        ['Политика безопасности контента','Content security policy'],
        ['Защита от фреймов и контроль DOM:','Frame protection and DOM monitoring:'],
        ['Авторские права AEON CORE','AEON CORE copyright'],
        ['Объекты интеллектуальной собственности.','Intellectual property.'],
        ['Использование сайта.','Website use.'],
        ['Сгенерированные материалы.','Generated materials.'],
        ['Материалы пользователя.','User materials.'],
        ['Атрибуция и идентификаторы.','Attribution and identifiers.'],
        ['Сторонние материалы и открытые лицензии.','Third-party materials and open licenses.'],
        ['Название и визуальная идентичность.','Name and visual identity.'],
        ['Запрещённые действия.','Prohibited actions.'],
        ['Обращения о нарушении прав.','Copyright complaints.'],
        ['Лицензирование и разрешения.','Licensing and permissions.'],
        ['Сохранение законных прав.','Preservation of legal rights.'],
        ['НАЙТИ В ТЕКСТЕ','FIND IN TEXT'],
        ['ЗАМЕНИТЬ НА','REPLACE WITH'],
        ['Фраза для поиска','Text to find'],
        ['Новый текст','Replacement text'],
        ['ЗАМЕНИТЬ ВСЁ','REPLACE ALL'],
        ['ЧАСТЫЕ СЛОВА','MOST FREQUENT WORDS'],
        ['Фокус-сессия','Focus session'],
        ['ФОКУС-СЕССИЯ','FOCUS SESSION'],
        ['ГОТОВ К РАБОТЕ','READY TO FOCUS'],
        ['ГОТОВО К ФОКУСУ','READY TO FOCUS'],
        ['НАЧАТЬ','START'],
        ['ПАУЗА','PAUSE'],
        ['ПРОДОЛЖИТЬ','RESUME'],
        ['СБРОСИТЬ','RESET'],
        ['5 МИН','5 MIN'],
        ['25 МИН','25 MIN'],
        ['50 МИН','50 MIN'],
        ['СЕССИЯ ЗАВЕРШЕНА','SESSION COMPLETE'],
        ['ФОКУС-СЕССИЯ ИДЁТ','FOCUS SESSION IN PROGRESS'],
        ['Таймер работает в этой вкладке. При закрытии страницы текущая сессия сбрасывается.','The timer runs in this tab. Closing the page resets the current session.'],
        ['Введите текст для поиска','Enter text to find'],
        ['Совпадений не найдено','No matches found'],
        ['Замен выполнено: ','Replacements made: '],
        ['Значимые слова не найдены.','No meaningful words found.'],
        ['Фокус-сессия завершена. Сделайте небольшой перерыв.','Focus session complete. Take a short break.'],
        ['Автосохранение редактора','Editor autosave'],
        ['НАЙТИ В ТЕКСТЕ','FIND IN TEXT'],
        ['Введите название или текст заметки','Enter a note title or text'],
        ['Личные заметки хранятся в браузере на этом устройстве','Personal notes are stored in this browser on this device']
    ];
    pairs.push(...[["Вернуть обычный режим","Return to normal view"],["Процедурное изображение AEON CORE","AEON CORE procedural artwork"],["Наверх","Back to top"],["Паспорт текущего смыслового блока","Current idea block passport"],["Паспорт смыслового блока","Idea block passport"],["Краткая карта текущего синтеза: объём, время чтения, тематические опоры и вопрос, который помогает продолжить исследование.","A concise map of the current synthesis: length, reading time, key concepts, and a question to guide further exploration."],["ОЖИДАНИЕ БЛОКА","WAITING FOR A BLOCK"],["Тематическое направление","Subject area"],["Слова","Words"],["Чтение","Reading time"],["ID блока","Block ID"],["Ключевые понятия","Key concepts"],["КОПИРОВАТЬ ПАСПОРТ","COPY PASSPORT"],["ИНСТРУМЕНТЫ ЧТЕНИЯ","READING TOOLS"],["НОВЫЙ ВОПРОС","NEW QUESTION"],["После генерации здесь появится вопрос для дальнейшего исследования.","A follow-up question will appear here after generation."],["Какая предпосылка этого рассуждения нуждается в отдельной проверке?","Which assumption in this line of reasoning needs to be examined separately?"],["Как изменится вывод, если поменять исходные условия?","How would the conclusion change if the initial conditions were different?"],["Какой пример лучше всего подтверждает или опровергает центральный тезис?","Which example best supports or challenges the central thesis?"],["Какие альтернативные объяснения могут описать то же явление?","Which alternative explanations could account for the same phenomenon?"],["Где проходит граница применимости этого вывода?","Where are the limits of this conclusion's applicability?"],["Какое понятие стоит определить точнее, прежде чем двигаться дальше?","Which concept should be defined more precisely before proceeding?"],["БЛОК АКТИВЕН","BLOCK ACTIVE"],["Общая тема","General topic"],["AEON CORE — ПАСПОРТ СМЫСЛОВОГО БЛОКА","AEON CORE — IDEA BLOCK PASSPORT"],["Тема:","Topic:"],["Направление:","Area:"],["Объём:","Length:"],["слов","words"],["Ориентировочное время чтения:","Estimated reading time:"],["мин","min"],["Основной тезис:","Main thesis:"],["Контекст:","Context:"],["Паспорт скопирован","Passport copied"],["Не удалось скопировать материал","Could not copy the material"],["Инструменты чтения появятся после загрузки блока","Reading tools will be available after a block is loaded"],["БЫСТРЫЕ ТЕМАТИЧЕСКИЕ ЗАГОТОВКИ","QUICK TOPIC STARTERS"],["ФИЛОСОФИЯ","PHILOSOPHY"],["МЕДИЦИНА","MEDICINE"],["НАУКА","SCIENCE"],["ПСИХОЛОГИЯ","PSYCHOLOGY"],["ТЕХНОЛОГИИ","TECHNOLOGY"],["ИСТОРИЯ","HISTORY"],["ЭКОЛОГИЯ","ECOLOGY"],["ИСКУССТВО","ART"],["Свобода и ответственность человека","Human freedom and responsibility"],["Как организм поддерживает внутреннее равновесие","How the body maintains internal balance"],["Как научная гипотеза проходит проверку","How a scientific hypothesis is tested"],["Внимание, память и формирование привычек","Attention, memory, and habit formation"],["Человек и интеллектуальные технологии","People and intelligent technologies"],["Как исторический контекст меняет общество","How historical context changes society"],["Устойчивость экосистем и влияние человека","Ecosystem resilience and human impact"],["Геометрия, свет и восприятие формы","Geometry, light, and the perception of form"],["Личная библиотека синтезированных материалов. Ищите записи по теме, направлению, авторской метке или ID; создавайте резервные копии и переносите архив между устройствами.","A personal library of generated materials. Search by topic, area, author label, or ID; create backups and transfer the archive between devices."],["Сортировка архива","Archive sorting"],["Сначала новые","Newest first"],["Сначала старые","Oldest first"],["По направлению","By subject area"],["СКАЧАТЬ ОТЧЁТ","DOWNLOAD REPORT"],["Принцип работы:","How it works:"],["защита строится вокруг локального шифрования архива и безопасного обращения с браузерным профилем. Состояние индикаторов не является гарантией отсутствия уязвимостей. Для критичных данных используйте специализированные аудированные решения.","protection is based on local archive encryption and safe handling of the browser profile. Indicator status does not guarantee that the application has no vulnerabilities. Use specialized, independently audited solutions for critical data."],["01 / КРИПТОГРАФИЯ","01 / CRYPTOGRAPHY"],["Защищённый режим архива","Protected archive mode"],["При включённом мастер-пароле архив шифруется алгоритмом AES-256-GCM. Ключ выводится из мастер-пароля с помощью PBKDF2-SHA-512 с 210 000 итерациями. Для контейнера используются случайная соль и 96-битный вектор инициализации. Аутентификационный тег GCM позволяет обнаружить изменение зашифрованных данных при расшифровке.","When a master password is enabled, the archive is encrypted with AES-256-GCM. The key is derived from the master password using PBKDF2-SHA-512 with 210,000 iterations. Each container uses a random salt and a 96-bit initialization vector. The GCM authentication tag detects changes to encrypted data during decryption."],["Мастер-пароль не сохраняется приложением в открытом виде. Если пароль утерян, приложение не располагает серверной копией ключа и не может восстановить содержимое зашифрованного архива.","The application does not store the master password in plaintext. If the password is lost, there is no server-side copy of the key and the encrypted archive cannot be recovered by the application."],["02 / ЛОКАЛЬНОЕ ХРАНЕНИЕ","02 / LOCAL STORAGE"],["Где находятся данные","Where data is stored"],["Архив, настройки, отметка ознакомления с условиями и заметки размещаются в хранилищах текущего браузерного профиля на устройстве. Настройки и заметки не являются частью шифрованного архива, если отдельно не сохранены в сейфе.","The archive, settings, acknowledgement of the notice, and notes are stored in the current browser profile on this device. Settings and notes are not part of the encrypted archive unless they are separately saved in the vault."],["Очистка данных сайта, использование приватного режима, сброс профиля, синхронизация браузера или удаление браузера могут изменить доступность локальных записей. Делайте резервные копии и проверяйте их восстановление.","Clearing site data, using private browsing, resetting a profile, browser synchronization, or removing the browser may affect access to local records. Create backups and test that they can be restored."],["03 / УПРАВЛЕНИЕ ДОСТУПОМ","03 / ACCESS CONTROL"],["Мастер-пароль и блокировка","Master password and locking"],["Мастер-пароль защищает содержимое архивного контейнера в защищённом режиме. После периода бездействия открытый сейф автоматически блокируется. Дополнительно предусмотрена временная пауза после серии неудачных попыток разблокировки.","The master password protects the archive container in protected mode. An unlocked vault is automatically locked after a period of inactivity. A temporary pause also follows a series of unsuccessful unlock attempts."],["После разблокировки данные, необходимые для отображения, доступны текущей вкладке. Поэтому следует блокировать сейф при уходе от устройства и защищать сам браузерный профиль.","After unlocking, the data required for display is available to the active tab. Lock the vault when leaving the device and protect the browser profile itself."],["04 / ИМПОРТ И ЭКСПОРТ","04 / IMPORT AND EXPORT"],["Файлы и резервные копии","Files and backups"],["Импорт принимает файлы JSON и AEON размером не более 5 МБ. Данные проходят проверку формата и структуры перед добавлением в архив. Такая проверка снижает вероятность ошибок обработки, но не является антивирусным сканированием.","Import accepts JSON and AEON files up to 5 MB. Data is checked for format and structure before being added to the archive. These checks reduce processing errors but are not an antivirus scan."],["Экспортированные файлы сохраняются вне контроля приложения. Храните резервные копии в защищённом месте и не открывайте неизвестные файлы. Шифрованную копию проверяйте тестовым восстановлением.","Exported files are outside the application's control. Keep backups in a protected location and do not open unknown files. Test encrypted backups by restoring them."],["05 / ЛОКАЛЬНАЯ ГЕНЕРАЦИЯ","05 / LOCAL GENERATION"],["Обработка темы и материалов","Topic and content processing"],["Тексты, процедурные изображения и музыкальные последовательности формируются встроенными алгоритмами в браузере. Встроенный генератор не отправляет пользовательскую тему на внешний ИИ API и не выполняет автоматический поиск по интернету.","Text, procedural images, and musical sequences are created by built-in browser algorithms. The built-in generator does not send user topics to an external AI API or perform automatic web searches."],["При переходе по внешней ссылке пользователь покидает приложение. Хостинг сайта может вести технические журналы запросов по собственной конфигурации и политике.","Following an external link takes the user outside the application. The hosting provider may maintain technical request logs according to its own configuration and policies."],["06 / МОДЕЛЬ УГРОЗ","06 / THREAT MODEL"],["Что защищает приложение и чего не гарантирует","What the application protects and what it does not guarantee"],["Мастер-пароль и AES-GCM предназначены для защиты сохранённого архива от чтения без пароля и выявления изменений контейнера. Ограничения импорта и проверка структуры помогают безопаснее обрабатывать входящие данные.","The master password and AES-GCM are intended to protect the saved archive from being read without the password and to detect changes to the container. Import limits and structure checks help process incoming data more safely."],["Приложение не защищает от вредоносного ПО, компрометации устройства или браузера, вредоносных расширений, уязвимостей в самом коде, доступа к разблокированной сессии, DevTools, копирования исходного кода, скриншотов или записи экрана. Клиентский HTML не является DRM-системой.","The application does not protect against malware, a compromised device or browser, malicious extensions, vulnerabilities in the application code, access to an unlocked session, developer tools, source-code copying, screenshots, or screen recording. Client-side HTML is not a DRM system."],["07 / ПУБЛИКАЦИЯ","07 / DEPLOYMENT"],["Настройки сервера и HTTPS","Server settings and HTTPS"],["Для публичного размещения используйте HTTPS и настройте серверные заголовки Content-Security-Policy, X-Content-Type-Options: nosniff, Referrer-Policy и Permissions-Policy. Директива frame-ancestors задаётся через HTTP-заголовок CSP; мета-тег HTML не заменяет эту настройку.","For public hosting, use HTTPS and configure the Content-Security-Policy, X-Content-Type-Options: nosniff, Referrer-Policy, and Permissions-Policy response headers. The frame-ancestors directive must be set through the CSP HTTP header; an HTML meta tag does not replace this setting."],["Перед публикацией проверьте разрешённые источники скриптов, стилей, изображений и соединений, обновите серверное окружение и исключите неиспользуемые сторонние компоненты.","Before publishing, review the permitted script, style, image, and connection sources, update the hosting environment, and remove unused third-party components."],["08 / ПРОВЕРКА И ОГРАНИЧЕНИЯ","08 / CHECKS AND LIMITATIONS"],["Статус не равен аудиту","A status check is not an audit"],["Панель состояния показывает доступность Web Crypto, локального хранилища, защищённого контекста и состояние сейфа в данном браузере. Зелёный индикатор означает доступность отдельной функции, а не подтверждение полной безопасности сайта.","The status panel reports the availability of Web Crypto, local storage, a secure context, and the vault state in this browser. A green indicator means that an individual feature is available; it does not certify the overall security of the website."],["Независимый аудит безопасности и тестирование на проникновение для этой сборки не заявляются. Не используйте сайт как единственное хранилище данных, для которых требуется сертифицированная или независимо аудированная система.","No independent security audit or penetration test is claimed for this build. Do not use the website as the sole storage location for data that requires a certified or independently audited system."],["1. Область действия.","1. Scope."],["Эта политика описывает поведение клиентской версии AEON CORE, реализованной в предоставленном HTML-файле. Фактическая обработка на хостинге, CDN или платформе размещения может дополнительно регулироваться их собственными правилами и журналами сервера.","This policy describes the behavior of the client-side version of AEON CORE implemented in the published HTML file. Hosting, CDN, or deployment platforms may additionally process data under their own policies and server logs."],["2. Генерация.","2. Generation."],["Встроенная процедурная генерация текста, графики Canvas и музыкальных последовательностей выполняется средствами браузера. Функции генерации не обращаются к внешнему ИИ API и не отправляют тему пользователя на генеративный сервер.","Procedural text, Canvas graphics, and musical sequences are generated by the browser. Generation features do not call an external AI API or send the user's topic to a generation server."],["3. Локальные данные.","3. Local data."],["Настройки, подтверждение ознакомления с условиями, заметки и архив сохраняются в хранилищах браузера на текущем устройстве и в текущем профиле. Поведение хранилища зависит от настроек браузера; очистка данных сайта, приватный режим, сброс профиля или удаление браузера могут привести к потере данных.","Settings, acknowledgement of the notice, notes, and the archive are stored in the browser on the current device and profile. Storage behavior depends on browser settings; clearing site data, private browsing, resetting a profile, or removing the browser may cause data loss."],["4. Режим сейфа.","4. Vault mode."],["Когда включён мастер-пароль, сохранённый архив защищается AES-256-GCM, а ключ выводится из пароля через PBKDF2-SHA-512 с параметрами, заданными в коде. Без мастер-пароля локальный режим не следует считать эквивалентом шифрования от лица, имеющего доступ к профилю браузера.","When a master password is enabled, the saved archive is protected with AES-256-GCM, and the key is derived from the password through PBKDF2-SHA-512 using the parameters in the source code. Without a master password, the local-key mode should not be considered equivalent to encryption against someone who can access the browser profile."],["5. Доступ к открытому содержимому.","5. Access to unlocked content."],["После разблокировки отображаемые материалы доступны текущей вкладке и пользователю устройства. Шифрование локального архива не защищает от вредоносных расширений, вредоносного ПО, компрометации устройства, уязвимостей приложения или съёмки экрана.","After unlocking, displayed content is available to the active tab and the device user. Local archive encryption does not protect against malicious extensions, malware, device compromise, application vulnerabilities, or screen capture."],["6. Сеть и сторонние ресурсы.","6. Network and third-party resources."],["Приложение может открывать внешние ссылки по инициативе пользователя. При публикации хостинг может обрабатывать IP-адрес, технические журналы и данные запросов по своим правилам. Мета-тег CSP не заменяет серверные HTTP-заголовки и сам по себе не доказывает отсутствие сетевой телеметрии на стороне хостинга.","The application can open external links at the user's request. When published, the hosting provider may process IP addresses, technical logs, and request data under its own policies. A CSP meta tag does not replace server HTTP headers and does not prove that the hosting provider performs no network telemetry."],["7. Экспорт и удаление.","7. Export and deletion."],["Экспортированные файлы находятся вне контроля браузерного хранилища приложения. Удаление записи на сайте не удаляет ранее скачанные копии, резервные файлы или копии в синхронизируемом профиле.","Exported files are outside the application's browser storage. Deleting an entry from the website does not delete previously downloaded copies, backup files, or copies in a synchronized profile."],["8. Управление данными.","8. Data management."],["Пользователь самостоятельно отвечает за резервные копии, защиту устройства и выбор данных, которые вводит в приложение. Не храните в заметках и темах пароли, платёжные реквизиты и другие секреты.","Users are responsible for backups, device protection, and the data they enter into the application. Do not store passwords, payment details, or other secrets in notes or topics."],["1. Защита сохранённого архива.","1. Protection of the saved archive."],["Для архива доступен режим шифрования AES-256-GCM с ключом, полученным из мастер-пароля через PBKDF2-SHA-512. Аутентификационный тег GCM позволяет обнаружить изменение зашифрованного контейнера при расшифровке.","The archive supports AES-256-GCM encryption with a key derived from the master password through PBKDF2-SHA-512. The GCM authentication tag can detect changes to the encrypted container during decryption."],["2. Проверка входных файлов.","2. Imported file validation."],["Импорт ограничен поддерживаемыми форматами JSON и AEON и максимальным размером, заданным в приложении. Проверка формата и структуры снижает риск ошибок обработки, но не заменяет полноценную песочницу или антивирусную проверку.","Imports are limited to the supported JSON and AEON formats and the maximum file size defined by the application. Format and structure checks reduce processing errors but do not replace a full sandbox or antivirus scan."],["3. Маркировка и авторство.","3. Labels and authorship."],["ID, SIG и подпись в экспортируемом постере служат внутренней маркировкой AEON CORE. Они не являются квалифицированной электронной подписью, сертификатом авторства, независимой временной меткой или доказательством исключительных прав.","The ID, SIG, and label on an exported poster are internal AEON CORE identifiers. They are not a qualified electronic signature, certificate of authorship, independent timestamp, or proof of exclusive rights."],["4. Ограничения браузера.","4. Browser limitations."],["Запрет контекстного меню и перетаскивания — интерфейсные меры. Они не предотвращают просмотр исходного кода, DevTools, копирование текста, запись экрана, скриншоты или получение изображения другим способом. Клиентский HTML не предоставляет DRM-защиту.","Disabling the context menu and drag-and-drop are interface-level measures. They do not prevent source-code inspection, developer tools, text copying, screen recording, screenshots, or capturing an image by other means. Client-side HTML does not provide DRM protection."],["5. Рекомендации.","5. Recommendations."],["Используйте мастер-пароль, блокируйте сейф при уходе от устройства, храните резервную копию отдельно и публикуйте сайт по HTTPS с настроенными серверными заголовками безопасности.","Use a master password, lock the vault when leaving the device, keep a separate backup, and publish the website over HTTPS with configured server security headers."],["1. Назначение.","1. Purpose."],["AEON CORE — браузерная среда для процедурной генерации текстовых материалов, геометрических изображений и музыкальных последовательностей, а также для локального хранения пользовательских результатов.","AEON CORE is a browser-based environment for procedural generation of text materials, geometric images, and musical sequences, as well as local storage of user results."],["2. Допустимое использование.","2. Acceptable use."],["Пользователь обязуется соблюдать применимое законодательство, права третьих лиц и условия лицензий на сторонние компоненты. Запрещается использовать сайт для распространения незаконного контента, нарушения прав, обмана или причинения вреда.","Users must comply with applicable law, third-party rights, and the license terms of third-party components. The website must not be used to distribute unlawful content, infringe rights, deceive, or cause harm."],["3. Пользовательский ввод.","3. User input."],["Пользователь сохраняет права на собственные материалы в пределах, предусмотренных применимым законодательством, и подтверждает наличие необходимых разрешений на загрузку и использование стороннего материала.","Users retain rights to their own materials as provided by applicable law and confirm that they have the necessary permissions to upload and use third-party material."],["4. Результаты генерации.","4. Generated results."],["Результаты создаются локальными алгоритмами и шаблонами. Они могут быть неполными, повторяться, содержать ошибки или совпадать с общедоступными формулировками. Пользователь самостоятельно проверяет результат перед публикацией, коммерческим применением или использованием в профессиональной деятельности.","Results are created by local algorithms and templates. They may be incomplete, repetitive, contain errors, or resemble publicly available wording. Users must review results before publication, commercial use, or professional use."],["5. Права на проект.","5. Project rights."],["Доступ к интерфейсу не передаёт права на исходный код, оригинальную структуру, дизайн, фирменные обозначения и материалы, права на которые принадлежат соответствующим правообладателям. Использование таких материалов вне предоставленных законом исключений требует лицензии или разрешения.","Access to the interface does not transfer rights to the source code, original structure, design, branding, or materials owned by their respective rights holders. Use of these materials beyond statutory exceptions requires a license or permission."],["6. Доступность и изменения.","6. Availability and changes."],["Функции предоставляются в текущем техническом состоянии. Возможны ошибки браузера, потери локальных данных и несовместимость с отдельными устройствами. Рекомендуется сохранять резервные копии.","Features are provided in their current technical state. Browser errors, loss of local data, and incompatibility with some devices may occur. Backups are recommended."],["7. Изменение условий.","7. Changes to these terms."],["Условия могут обновляться при изменении функций, законодательства или состава используемых компонентов. Перед существенным использованием следует ознакомиться с актуальной редакцией.","These terms may be updated when features, laws, or included components change. Review the current version before significant use."],["1. Текст.","1. Text."],["Встроенный генератор использует локальные словари, правила, шаблоны и алгоритмическую сборку по теме, категории, формату и параметрам пользователя. Он не является подключённой облачной языковой моделью и не выполняет автоматический поиск по интернету.","The built-in generator uses local dictionaries, rules, templates, and algorithmic composition based on the topic, category, format, and user settings. It is not a connected cloud language model and does not perform automatic web searches."],["2. Изображения.","2. Images."],["Визуальные композиции создаются локально средствами HTML5 Canvas из математических примитивов и параметров выбранного стиля. Это процедурная графика, а не подключённая внешняя система генерации изображений.","Visual compositions are created locally with HTML5 Canvas using mathematical primitives and parameters of the selected style. This is procedural graphics, not a connected external image-generation system."],["3. Музыка.","3. Audio."],["Звуковые последовательности создаются браузерным Web Audio API с использованием осцилляторов, огибающих, ладов и ритмических параметров. Для воспроизведения браузер требует пользовательского действия и может приостанавливать звук в фоновой вкладке.","Audio sequences are created with the browser's Web Audio API using oscillators, envelopes, scales, and rhythmic parameters. The browser requires a user action to start playback and may pause audio in a background tab."],["4. Достоверность.","4. Reliability."],["Генератор формирует черновой материал и не проверяет факты по первичным источникам. Медицинские, правовые, финансовые, научные и инженерные сведения необходимо независимо сверять с актуальными профессиональными источниками.","The generator creates draft material and does not verify facts against primary sources. Medical, legal, financial, scientific, and engineering information must be independently checked against current professional sources."],["1. Материалы проекта.","1. Project materials."],["Исходный код, оригинальная композиция интерфейса, фирменная символика, тексты документации и оригинальные графические элементы охраняются в той мере, в какой они являются объектами авторского права или иных прав и принадлежат правообладателю проекта. Права на сторонние библиотеки, шрифты, инструменты и другие включённые компоненты сохраняются за их владельцами и определяются соответствующими лицензиями.","The source code, original interface composition, branding, documentation text, and original graphics are protected to the extent that they qualify for copyright or other rights and belong to the project's rights holder. Rights to third-party libraries, fonts, tools, and other included components remain with their owners and are governed by their respective licenses."],["2. Обозначения.","2. Identifiers."],["Название AEON CORE и символика используются для идентификации проекта. Указание названия или знака на странице само по себе не означает государственной регистрации товарного знака.","The AEON CORE name and symbols identify the project. Displaying a name or symbol on a page does not by itself mean that a trademark has been registered."],["3. Пользовательские материалы.","3. User materials."],["Пользователь сохраняет права на загружаемые и вводимые им материалы при условии, что он обладает такими правами. Пользователь несёт ответственность за разрешения на использование сторонних текстов, изображений и иных объектов.","Users retain rights to materials they upload or enter, provided they hold those rights. Users are responsible for obtaining permission to use third-party text, images, and other works."],["4. Процедурные результаты.","4. Procedural results."],["Тексты, визуальные композиции и звуковые последовательности создаются встроенными алгоритмами. Правовой режим конкретного результата зависит от применимого законодательства, творческого вклада пользователя и возможного включения материалов третьих лиц. Сайт не гарантирует исключительность, уникальность или автоматическое возникновение исключительного права на каждый результат.","Text, visual compositions, and audio sequences are created by built-in algorithms. The legal status of a specific result depends on applicable law, the user's creative contribution, and possible inclusion of third-party material. The website does not guarantee exclusivity, uniqueness, or automatic creation of an exclusive right in every result."],["5. Разрешённое использование.","5. Permitted use."],["Пользователь вправе сохранять и использовать созданные им материалы с учётом применимого законодательства и прав третьих лиц. Использование исходного кода, оригинального оформления и иных материалов самого проекта для перепубликации, продажи или создания производного продукта требует законного основания, лицензии или разрешения правообладателя, если исключение не предусмотрено законом.","Users may save and use materials they create, subject to applicable law and third-party rights. Re-publication, sale, or creation of derivative products using the project's source code, original design, or other project materials requires a legal basis, license, or rights-holder permission unless an exception is provided by law."],["6. Атрибуция.","6. Attribution."],["Встроенные ID и SIG являются метками приложения. Они не подтверждают личность автора, дату создания, независимое происхождение или юридическую регистрацию прав. Для подтверждения авторства сохраняйте исходные файлы, историю версий, доказательства создания и при необходимости используйте независимые службы временных меток или электронной подписи.","Built-in IDs and SIG values are application labels. They do not verify an author's identity, creation date, independent origin, or legal registration of rights. To document authorship, keep source files, version history, and creation evidence, and use independent timestamping or digital-signature services when necessary."],["7. Обращения о нарушении прав.","7. Rights infringement reports."],["Сообщение о предполагаемом нарушении должно указывать спорный материал, точное место его размещения, описание права, сведения о заявителе и способ обратной связи. До публикации официального контактного адреса обращения можно направлять владельцу ресурса через канал, указанный на странице размещения сайта.","A report of suspected infringement should identify the disputed material, its exact location, the right claimed, the reporter, and a way to respond. Until an official contact address is published, reports may be sent to the site owner through the contact channel listed on the hosting page."],["1. Информационный характер.","1. Informational nature."],["Содержимое AEON CORE создаётся процедурными шаблонами и не является профессиональной консультацией, научной экспертизой, диагнозом, назначением лечения, юридическим заключением, финансовой рекомендацией или инженерным расчётом.","AEON CORE content is generated from procedural templates and is not professional advice, scientific expert analysis, a diagnosis, medical treatment, a legal opinion, financial advice, or an engineering calculation."],["2. Проверка фактов.","2. Fact checking."],["Алгоритм не подключён к базе актуальных источников и не проверяет изменения законодательства, медицинских рекомендаций, рыночных данных, стандартов или научных публикаций. Проверяйте значимые утверждения по официальным и первичным источникам.","The algorithm is not connected to a current source database and does not check changes to laws, medical guidance, market data, standards, or scientific publications. Verify important claims against official and primary sources."],["3. Риск использования.","3. Use at your own risk."],["Перед принятием решений учитывайте контекст, ограничения и возможные последствия. Для вопросов, связанных со здоровьем, правом, финансами, безопасностью и инженерными системами, обращайтесь к квалифицированным специалистам.","Consider context, limitations, and possible consequences before making decisions. Consult qualified professionals about health, legal, financial, safety, and engineering matters."],["4. Сохранность.","4. Data preservation."],["Локальные данные зависят от браузерного профиля и состояния устройства. Пользователь отвечает за экспорт резервных копий и сохранение мастер-пароля. Потерянный пароль защищённого архива может сделать данные недоступными.","Local data depends on the browser profile and device state. Users are responsible for exporting backups and keeping the master password safe. Losing the password to a protected archive may make the data inaccessible."],["1. Рекламные интеграции.","1. Advertising integrations."],["В текущем HTML-коде AEON CORE нет встроенных рекламных сетей, рекламных баннеров или рекламных пикселей. Это описание относится к файлу приложения и не исключает собственные механизмы хостинга или платформы размещения.","The current AEON CORE HTML does not include built-in ad networks, advertising banners, or advertising pixels. This describes the application file and does not rule out mechanisms used by the hosting provider or deployment platform."],["2. Аналитика.","2. Analytics."],["Встроенная функциональность не требует сторонних аналитических SDK для генерации текста, графики или музыки. Сервер размещения может вести технические журналы запросов по собственным правилам.","The built-in text, graphics, and audio generation features do not require third-party analytics SDKs. The hosting server may maintain technical request logs under its own policies."],["3. Внешние ссылки.","3. External links."],["При переходе на сторонний сайт действуют его политика конфиденциальности и условия. Не вводите на внешних ресурсах данные, которые не предназначены для передачи им.","When visiting a third-party website, its privacy policy and terms apply. Do not enter data on external sites that is not intended to be shared with them."],["4. Установка как приложения.","4. App installation."],["Поддержка PWA зависит от HTTPS, манифеста, браузера и конфигурации хостинга. Наличие адаптивной вёрстки не гарантирует одинаковую работу на каждом устройстве.","PWA support depends on HTTPS, the manifest, the browser, and hosting configuration. Responsive layout does not guarantee identical behavior on every device."],["Криптография архива.","Archive cryptography."],["В режиме мастер-пароля архив шифруется AES-256-GCM; ключ получается через PBKDF2-SHA-512 с 210 000 итерациями и случайной солью. Для шифрования применяется случайный 96-битный IV.","In master-password mode, the archive is encrypted with AES-256-GCM; the key is derived through PBKDF2-SHA-512 with 210,000 iterations and a random salt. Encryption uses a random 96-bit IV."],["Хранение.","Storage."],["Данные находятся в localStorage текущего браузерного профиля. Без мастер-пароля режим локального ключа не защищает от лица, получившего доступ к профилю или выполняющего код в контексте страницы.","Data is stored in localStorage for the current browser profile. Without a master password, local-key mode does not protect against someone who can access the profile or execute code in the page context."],["Сессия.","Session."],["Сейф поддерживает блокировку после периода бездействия и ограничение последовательных попыток ввода. Отображаемые данные доступны открытой вкладке после расшифровки.","The vault supports automatic locking after inactivity and limits consecutive unlock attempts. After decryption, displayed data is available to the active tab."],["Импорт.","Import."],["Принимаются JSON и AEON; размер файла ограничен 5 МБ. Форматные проверки не гарантируют безопасность устройства и не заменяют отдельную проверку неизвестного файла.","JSON and AEON files are accepted, with a 5 MB file-size limit. Format checks do not guarantee device security or replace separate inspection of an unknown file."],["Пределы модели.","Model limitations."],["Приложение не защищает от вредоносного ПО, компрометации браузера, расширений, доступа к разблокированной вкладке, съёмки экрана, копирования исходного кода или уязвимости в самом приложении.","The application does not protect against malware, browser compromise, extensions, access to an unlocked tab, screen capture, source-code copying, or vulnerabilities in the application itself."],["Размещение.","Hosting."],["Для публичного сайта необходимы HTTPS и корректные серверные HTTP-заголовки безопасности. Meta CSP не заменяет серверную CSP и не может задать frame-ancestors.","A public website requires HTTPS and correctly configured server security headers. A CSP meta tag does not replace a server CSP and cannot set frame-ancestors."],["Аудит.","Audit."],["Независимый аудит безопасности и тестирование на проникновение для этого файла не заявляются.","No independent security audit or penetration test is claimed for this file."],["WEB CRYPTO","WEB CRYPTO"],["ДОСТУПЕН","AVAILABLE"],["НЕДОСТУПЕН","UNAVAILABLE"],["НЕ ПОДТВЕРЖДЁН","NOT CONFIRMED"],["ОГРАНИЧЕН","RESTRICTED"],["ЗАБЛОКИРОВАН","LOCKED"],["МАСТЕР-ПАРОЛЬ АКТИВЕН","MASTER PASSWORD ACTIVE"],["БЕЗ МАСТЕР-ПАРОЛЯ","NO MASTER PASSWORD"],["Используйте не менее 12 символов и минимум 3 типа: строчные, заглавные, цифры, специальные знаки","Use at least 12 characters and at least 3 character types: lowercase, uppercase, digits, and special characters"],["Слишком много попыток. Повторите через ","Too many attempts. Try again in "],[" сек."," sec."],["Временная пауза после пяти неудачных попыток","A temporary pause follows five unsuccessful attempts"],["Сейф автоматически заблокирован после 10 минут бездействия","The vault was automatically locked after 10 minutes of inactivity"],["Профиль восстановлен. Перезагрузка страницы…","Profile restored. Reloading the page…"],["Не удалось импортировать профиль. Данные не изменены.","Could not import the profile. No data was changed."],["Разрешите открытие окна для печати","Allow the print window to open"],["Сначала сохраните текст","Save the text first"],["Вставьте текст, чтобы начать анализ","Paste text to begin analysis"],["Заметок пока нет. Создайте первую заметку.","There are no notes yet. Create the first note."],["Введите содержание заметки","Enter note content"],["Файл слишком большой","The file is too large"],["Неверный формат файла","Unsupported file format"],["Материал: ","Material: "],["Заметка ","Note "],["Удалить ","Delete "],["Отчёт о состоянии безопасности сохранён","Security status report saved"],["Тема и направление выбраны","Topic and subject area selected"],["БАЗОВЫЙ РЕЖИМ","DEFAULT MODE"],["ВЫБЕРИТЕ ОБЛАСТЬ И ТЕМУ","SELECT A SUBJECT AREA AND TOPIC"],["СОЗДАТЬ МАТЕРИАЛ И ОБРАЗ","GENERATE MATERIAL AND ARTWORK"],["ТЕМА, ВОПРОС ИЛИ ЗАДАЧА","TOPIC, QUESTION, OR TASK"],["СЛУЧАЙНАЯ ТЕМА","RANDOM TOPIC"],["ПАСПОРТ СМЫСЛОВОГО БЛОКА","IDEA BLOCK PASSPORT"]]);
    pairs.push(...[["Политика конфиденциальности и локальной обработки","Privacy and local data processing"],["Защита материалов и технические ограничения","Content protection and technical limitations"],["Условия использования AEON CORE","AEON CORE Terms of Use"],["Описание генеративных механизмов","How generation works"],["Авторские права и использование материалов","Copyright and use of materials"],["Ограничение ответственности и проверка материалов","Disclaimer and content verification"],["Реклама, аналитика и внешние сервисы","Advertising, analytics, and external services"],["Центр безопасности и модель угроз","Security center and threat model"],["Создавайте статьи, эссе, учебные материалы, практические руководства и доклады по 23 тематическим направлениям. Настройте аудиторию, цель, формат и контекст; текст и процедурное изображение формируются локальным движком в браузере.","Create articles, essays, learning materials, practical guides, and reports across 23 subject areas. Set the audience, purpose, format, and context; text and procedural artwork are generated locally in the browser."],["Сортировка архива","Archive sorting"],["ФИЛОСОФИЯ СОЗЕРЦАНИЯ","CONTEMPLATIVE PHILOSOPHY"],["ДИАЛЕКТИКА ПРОТИВОПОЛОЖНОСТЕЙ","DIALECTIC OF OPPOSITES"],["ЭКЗИСТЕНЦИАЛЬНЫЙ АНАЛИЗ","EXISTENTIAL ANALYSIS"],["СИСТЕМНЫЙ АНАЛИЗ","SYSTEMS ANALYSIS"],["ПОЭТИЧЕСКАЯ ОНТОЛОГИЯ","POETIC ONTOLOGY"],["Орбитальная структура","Orbital structure"],["Фрактальная структура","Fractal structure"],["Кибер-архитектура","Cyber architecture"],["Органическая форма","Organic form"],["Нейронная сеть","Neural network"],["Общая тема","General topic"],["АРХЕТИП: ","ARCHETYPE: "]]);
    pairs.push(...[["Закрыть","Close"],["Инструменты","Tools"]]);
    pairs.push(...[["Сначала создайте материал","Create material first"],["★ В СЕЙФЕ","★ SAVED TO VAULT"],["☆ СОХРАНИТЬ","☆ SAVE"],["Материал скопирован","Material copied"],["● ДОСТУПЕН","● AVAILABLE"],["● НЕДОСТУПЕН","● UNAVAILABLE"],["● ПОДТВЕРЖДЁН","● CONFIRMED"],["● НЕ ПОДТВЕРЖДЁН","● NOT CONFIRMED"],["Психология","Psychology"],["История","History"],["Образование","Education"],["Без названия","Untitled"],["Сейф Зашифрован (AES-256-GCM)","Vault encrypted (AES-256-GCM)"],["Сохранённые философские блоки защищены мастер-паролем и ключом PBKDF2-SHA512. Введите ключ доступа для расшифровки.","Saved Core blocks are protected by the master password and a PBKDF2-SHA-512-derived key. Enter the password to decrypt the archive."],["Введите пароль сейфа...","Enter vault password..."],["Сбросить Сейф","Reset vault"],["ЗАМЕТКА К ТЕКУЩЕМУ БЛОКУ","NOTE FOR THE CURRENT BLOCK"],["СОХРАНЯЕТСЯ ЛОКАЛЬНО, БЕЗ ШИФРОВАНИЯ","SAVED LOCALLY, NOT ENCRYPTED"],["Запишите собственную мысль, вопрос или вывод к этому материалу…","Add your own thought, question, or conclusion about this material…"],["Заметка привязана к ID текущего блока.","This note is linked to the current block ID."],["Скрыть визуальную колонку для сосредоточенного чтения","Hide the visual column for focused reading"],["Синтезировать новый смысл (→ / Пробел)","Generate a new idea (→ / Space)"],["Сохранить в шифрованный сейф (S)","Save to the encrypted vault (S)"],["Скопировать уникальную ссылку (L)","Copy the unique link (L)"],["Скопировать весь трактат с подписью","Copy the complete text with its label"],["Скачать подписанный постер PNG","Download the labelled PNG poster"],["Поделиться ссылкой","Share link"],["Предыдущий блок (←)","Previous block (←)"],["Скопировать прямую ссылку","Copy direct link"],["СИНТЕЗ СМЫСЛА ⮞","SYNTHESIZE MEANING ⮞"],["[КОПИРОВАТЬ ССЫЛКУ]","[COPY LINK]"],["КОПИРОВАТЬ","COPY"],["ОЧИСТИТЬ","CLEAR"],["Следующая итерация","Next iteration"],["симв.","chars"],["СИСТЕМНЫЙ АНАЛИЗ КОНТЕКСТА:","SYSTEMS CONTEXT ANALYSIS:"],["ДИАЛЕКТИЧЕСКАЯ ТРИАДА:","DIALECTICAL TRIAD:"],["ФЕНОМЕНОЛОГИЧЕСКИЙ СРЕЗ:","PHENOMENOLOGICAL VIEW:"],["ПЕРСОНАЛЬНЫЕ ИНСТРУМЕНТЫ","PERSONAL TOOLS"],["Чтение и работа с материалом","Reading and working with the material"],["МЕНЬШЕ","SMALLER"],["БОЛЬШЕ","LARGER"],["СБРОС","RESET"],["СЛУШАТЬ","LISTEN"],["ФОКУС","FOCUS"],["КОНЦЕПТУАЛЬНЫЙ КОНТЕКСТ","CONCEPTUAL CONTEXT"],["ПОНЯТИЙНАЯ РАМКА","CONCEPTUAL FRAMEWORK"],["ГЛАВНОЕ НАПРЯЖЕНИЕ","CENTRAL TENSION"],["ПРИМЕР ИЗ ОПЫТА","EXPERIENTIAL EXAMPLE"],["СМЫСЛ ВИЗУАЛЬНОГО ОБРАЗА","MEANING OF THE VISUAL IMAGE"],["КРАТКАЯ СТРУКТУРА","QUICK STRUCTURE"],["Основные идеи текущего блока","Main ideas in the current block"],["Нет отдельного фрагмента для этого раздела.","There is no separate passage for this section."],["Сводка составлена из текущего материала AEON CORE","Summary generated from the current AEON CORE material"],["Статус хранилища:","Vault status:"],["Заблокировано шифрованием","Locked by encryption"],["Многоуровневая криптография:","Multi-layer cryptography:"],["Персональный мастер-пароль:","Personal master password:"],["Обновить Пароль AES-256","Update AES-256 password"],["Установить Пароль AES-256","Set AES-256 password"],["Заблокировать сейф","Lock vault"],["Диагностика локальных подсистем ядра в реальном времени:","Real-time diagnostics of local Core subsystems:"],["Открыть UptimeRobot Monitor ↗","Open UptimeRobot monitor ↗"],["Браузер не разрешил продолжить воспроизведение","The browser did not allow playback to continue"],["Создана новая музыкальная композиция","A new music composition has been created"],["Создать следующую композицию","Create the next composition"],["Создать следующую музыкальную композицию","Create the next music composition"],["Смысл и реальность","Meaning and reality"],["Авторские права и интеллектуальная собственность","Copyright and intellectual property"],["Технология генерации AEON CORE","AEON CORE generation technology"],["Конфиденциальность и обработка данных","Privacy and data processing"],["Защита данных и контроль доступа","Data protection and access control"],["Центр безопасности AEON CORE","AEON CORE security center"],["Состояние системы и диагностика","System status and diagnostics"]]);
    pairs.push(...[["1. Область действия.","1. Scope."],["Эта политика описывает поведение клиентской версии AEON CORE, реализованной в предоставленном HTML-файле. Фактическая обработка на хостинге, CDN или платформе размещения может дополнительно регулироваться их собственными правилами и журналами сервера.","This policy describes the behavior of the client-side version of AEON CORE implemented in the published HTML file. Hosting, CDN, and deployment platforms may also process data under their own policies and server logs."],["2. Генерация.","2. Generation."],["Встроенная процедурная генерация текста, графики Canvas и музыкальных последовательностей выполняется средствами браузера. Функции генерации не обращаются к внешнему ИИ API и не отправляют тему пользователя на генеративный сервер.","Procedural text generation, Canvas graphics, and musical sequences are created by the browser. The generation features do not call an external AI API or send user topics to a remote generation server."],["3. Локальные данные.","3. Local data."],["Настройки, подтверждение ознакомления с условиями, заметки и архив сохраняются в хранилищах браузера на текущем устройстве и в текущем профиле. Поведение хранилища зависит от настроек браузера; очистка данных сайта, приватный режим, сброс профиля или удаление браузера могут привести к потере данных.","Settings, acknowledgement of the notice, notes, and the archive are stored in the browser on the current device and profile. Storage behavior depends on browser settings. Clearing site data, using private browsing, resetting a profile, or removing the browser may cause data loss."],["4. Режим сейфа.","4. Vault mode."],["Когда включён мастер-пароль, сохранённый архив защищается AES-256-GCM, а ключ выводится из пароля через PBKDF2-SHA-512 с параметрами, заданными в коде. Без мастер-пароля локальный режим не следует считать эквивалентом шифрования от лица, имеющего доступ к профилю браузера.","When a master password is enabled, the saved archive is protected with AES-256-GCM, and the key is derived from the password through PBKDF2-SHA-512 using the parameters defined in the source code. Without a master password, local-key mode does not protect against someone who can access the browser profile."],["5. Доступ к открытому содержимому.","5. Access to unlocked content."],["После разблокировки отображаемые материалы доступны текущей вкладке и пользователю устройства. Шифрование локального архива не защищает от вредоносных расширений, вредоносного ПО, компрометации устройства, уязвимостей приложения или съёмки экрана.","After the vault is unlocked, displayed content is available to the active tab and the device user. Local archive encryption does not protect against malicious extensions, malware, device compromise, application vulnerabilities, or screen capture."],["6. Сеть и сторонние ресурсы.","6. Network and third-party resources."],["Приложение может открывать внешние ссылки по инициативе пользователя. При публикации хостинг может обрабатывать IP-адрес, технические журналы и данные запросов по своим правилам. Мета-тег CSP не заменяет серверные HTTP-заголовки и сам по себе не доказывает отсутствие сетевой телеметрии на стороне хостинга.","The application may open external links at the user's request. When the site is published, the hosting provider may process IP addresses, technical logs, and request data under its own policies. A CSP meta tag does not replace server HTTP headers and does not prove that the hosting provider performs no network telemetry."],["7. Экспорт и удаление.","7. Export and deletion."],["Экспортированные файлы находятся вне контроля браузерного хранилища приложения. Удаление записи на сайте не удаляет ранее скачанные копии, резервные файлы или копии в синхронизируемом профиле.","Exported files are outside the application's browser storage. Deleting an entry from the website does not delete previously downloaded copies, backup files, or copies kept in a synchronized profile."],["8. Управление данными.","8. Data management."],["Пользователь самостоятельно отвечает за резервные копии, защиту устройства и выбор данных, которые вводит в приложение. Не храните в заметках и темах пароли, платёжные реквизиты и другие секреты.","Users are responsible for backups, device protection, and the data they enter into the application. Do not store passwords, payment details, or other secrets in notes or topics."],["1. Защита сохранённого архива.","1. Protection of the saved archive."],["Для архива доступен режим шифрования AES-256-GCM с ключом, полученным из мастер-пароля через PBKDF2-SHA-512. Аутентификационный тег GCM позволяет обнаружить изменение зашифрованного контейнера при расшифровке.","The archive supports AES-256-GCM encryption with a key derived from the master password through PBKDF2-SHA-512. The GCM authentication tag detects changes to the encrypted container during decryption."],["2. Проверка входных файлов.","2. Imported file validation."],["Импорт ограничен поддерживаемыми форматами JSON и AEON и максимальным размером, заданным в приложении. Проверка формата и структуры снижает риск ошибок обработки, но не заменяет полноценную песочницу или антивирусную проверку.","Imports are limited to the supported JSON and AEON formats and the maximum file size defined by the application. Format and structure checks reduce processing errors but do not replace a full sandbox or antivirus scan."],["3. Маркировка и авторство.","3. Labels and authorship."],["ID, SIG и подпись в экспортируемом постере служат внутренней маркировкой AEON CORE. Они не являются квалифицированной электронной подписью, сертификатом авторства, независимой временной меткой или доказательством исключительных прав.","The ID, SIG, and label on an exported poster are internal AEON CORE identifiers. They are not a qualified electronic signature, certificate of authorship, independent timestamp, or proof of exclusive rights."],["4. Ограничения браузера.","4. Browser limitations."],["Запрет контекстного меню и перетаскивания — интерфейсные меры. Они не предотвращают просмотр исходного кода, DevTools, копирование текста, запись экрана, скриншоты или получение изображения другим способом. Клиентский HTML не предоставляет DRM-защиту.","Disabling the context menu and drag-and-drop are interface-level measures. They do not prevent source-code inspection, developer tools, text copying, screen recording, screenshots, or capturing an image by other means. Client-side HTML does not provide DRM protection."],["5. Рекомендации.","5. Recommendations."],["Используйте мастер-пароль, блокируйте сейф при уходе от устройства, храните резервную копию отдельно и публикуйте сайт по HTTPS с настроенными серверными заголовками безопасности.","Use a master password, lock the vault when leaving the device, keep a separate backup, and publish the website over HTTPS with configured server security headers."],["1. Назначение.","1. Purpose."],["AEON CORE — браузерная среда для процедурной генерации текстовых материалов, геометрических изображений и музыкальных последовательностей, а также для локального хранения пользовательских результатов.","AEON CORE is a browser-based environment for procedural generation of text, geometric images, and musical sequences, as well as local storage of user results."],["2. Допустимое использование.","2. Acceptable use."],["Пользователь обязуется соблюдать применимое законодательство, права третьих лиц и условия лицензий на сторонние компоненты. Запрещается использовать сайт для распространения незаконного контента, нарушения прав, обмана или причинения вреда.","Users must comply with applicable law, third-party rights, and the license terms of third-party components. The website must not be used to distribute unlawful content, infringe rights, deceive, or cause harm."],["3. Пользовательский ввод.","3. User input."],["Пользователь сохраняет права на собственные материалы в пределах, предусмотренных применимым законодательством, и подтверждает наличие необходимых разрешений на загрузку и использование стороннего материала.","Users retain rights to their own materials as provided by applicable law and confirm that they have the necessary permissions to upload and use third-party material."],["4. Результаты генерации.","4. Generated results."],["Результаты создаются локальными алгоритмами и шаблонами. Они могут быть неполными, повторяться, содержать ошибки или совпадать с общедоступными формулировками. Пользователь самостоятельно проверяет результат перед публикацией, коммерческим применением или использованием в профессиональной деятельности.","Results are created by local algorithms and templates. They may be incomplete, repetitive, contain errors, or resemble publicly available wording. Users must review results before publication, commercial use, or professional use."],["5. Права на проект.","5. Project rights."],["Доступ к интерфейсу не передаёт права на исходный код, оригинальную структуру, дизайн, фирменные обозначения и материалы, права на которые принадлежат соответствующим правообладателям. Использование таких материалов вне предоставленных законом исключений требует лицензии или разрешения.","Access to the interface does not transfer rights to the source code, original structure, design, branding, or materials owned by their respective rights holders. Use of these materials beyond statutory exceptions requires a license or permission."],["6. Доступность и изменения.","6. Availability and changes."],["Функции предоставляются в текущем техническом состоянии. Возможны ошибки браузера, потери локальных данных и несовместимость с отдельными устройствами. Рекомендуется сохранять резервные копии.","Features are provided in their current technical state. Browser errors, loss of local data, and incompatibility with some devices may occur. Backups are recommended."],["7. Изменение условий.","7. Changes to the terms."],["Условия могут обновляться при изменении функций, законодательства или состава используемых компонентов. Перед существенным использованием следует ознакомиться с актуальной редакцией.","These terms may be updated when features, laws, or included components change. Review the current version before significant use."],["1. Текст.","1. Text."],["Встроенный генератор использует локальные словари, правила, шаблоны и алгоритмическую сборку по теме, категории, формату и параметрам пользователя. Он не является подключённой облачной языковой моделью и не выполняет автоматический поиск по интернету.","The built-in generator uses local dictionaries, rules, templates, and algorithmic composition based on the topic, category, format, and user settings. It is not a connected cloud language model and does not perform automatic web searches."],["2. Изображения.","2. Images."],["Визуальные композиции создаются локально средствами HTML5 Canvas из математических примитивов и параметров выбранного стиля. Это процедурная графика, а не подключённая внешняя система генерации изображений.","Visual compositions are created locally with HTML5 Canvas using mathematical primitives and parameters of the selected style. This is procedural graphics, not a connected external image-generation system."],["3. Музыка.","3. Audio."],["Звуковые последовательности создаются браузерным Web Audio API с использованием осцилляторов, огибающих, ладов и ритмических параметров. Для воспроизведения браузер требует пользовательского действия и может приостанавливать звук в фоновой вкладке.","Audio sequences are created with the browser's Web Audio API using oscillators, envelopes, scales, and rhythmic parameters. The browser requires a user action to start playback and may pause audio in a background tab."],["4. Достоверность.","4. Reliability."],["Генератор формирует черновой материал и не проверяет факты по первичным источникам. Медицинские, правовые, финансовые, научные и инженерные сведения необходимо независимо сверять с актуальными профессиональными источниками.","The generator creates draft material and does not verify facts against primary sources. Medical, legal, financial, scientific, and engineering information must be independently checked against current professional sources."],["1. Материалы проекта.","1. Project materials."],["Исходный код, оригинальная композиция интерфейса, фирменная символика, тексты документации и оригинальные графические элементы охраняются в той мере, в какой они являются объектами авторского права или иных прав и принадлежат правообладателю проекта. Права на сторонние библиотеки, шрифты, инструменты и другие включённые компоненты сохраняются за их владельцами и определяются соответствующими лицензиями.","The source code, original interface composition, branding, documentation text, and original graphics are protected to the extent that they qualify for copyright or other rights and belong to the project's rights holder. Rights to third-party libraries, fonts, tools, and other included components remain with their owners and are governed by their respective licenses."],["2. Обозначения.","2. Identifiers."],["Название AEON CORE и символика используются для идентификации проекта. Указание названия или знака на странице само по себе не означает государственной регистрации товарного знака.","The AEON CORE name and symbols identify the project. Displaying a name or symbol on a page does not by itself mean that a trademark has been registered."],["3. Пользовательские материалы.","3. User materials."],["Пользователь сохраняет права на загружаемые и вводимые им материалы при условии, что он обладает такими правами. Пользователь несёт ответственность за разрешения на использование сторонних текстов, изображений и иных объектов.","Users retain rights to materials they upload or enter, provided they hold those rights. Users are responsible for obtaining permission to use third-party text, images, and other works."],["4. Процедурные результаты.","4. Procedural results."],["Тексты, визуальные композиции и звуковые последовательности создаются встроенными алгоритмами. Правовой режим конкретного результата зависит от применимого законодательства, творческого вклада пользователя и возможного включения материалов третьих лиц. Сайт не гарантирует исключительность, уникальность или автоматическое возникновение исключительного права на каждый результат.","Text, visual compositions, and audio sequences are created by built-in algorithms. The legal status of a specific result depends on applicable law, the user's creative contribution, and possible inclusion of third-party material. The website does not guarantee exclusivity, uniqueness, or automatic creation of an exclusive right in every result."],["5. Разрешённое использование.","5. Permitted use."],["Пользователь вправе сохранять и использовать созданные им материалы с учётом применимого законодательства и прав третьих лиц. Использование исходного кода, оригинального оформления и иных материалов самого проекта для перепубликации, продажи или создания производного продукта требует законного основания, лицензии или разрешения правообладателя, если исключение не предусмотрено законом.","Users may save and use materials they create, subject to applicable law and third-party rights. Re-publication, sale, or creation of derivative products using the project's source code, original design, or other project materials requires a legal basis, license, or rights-holder permission unless an exception is provided by law."],["6. Атрибуция.","6. Attribution."],["Встроенные ID и SIG являются метками приложения. Они не подтверждают личность автора, дату создания, независимое происхождение или юридическую регистрацию прав. Для подтверждения авторства сохраняйте исходные файлы, историю версий, доказательства создания и при необходимости используйте независимые службы временных меток или электронной подписи.","Built-in IDs and SIG values are application labels. They do not verify an author's identity, creation date, independent origin, or legal registration of rights. To document authorship, keep source files, version history, and creation evidence, and use independent timestamping or digital-signature services when necessary."],["7. Обращения о нарушении прав.","7. Rights infringement reports."],["Сообщение о предполагаемом нарушении должно указывать спорный материал, точное место его размещения, описание права, сведения о заявителе и способ обратной связи. До публикации официального контактного адреса обращения можно направлять владельцу ресурса через канал, указанный на странице размещения сайта.","A report of suspected infringement should identify the disputed material, its exact location, the right claimed, the reporter, and a way to respond. Until an official contact address is published, reports may be sent to the site owner through the contact channel listed on the hosting page."],["1. Информационный характер.","1. Informational nature."],["Содержимое AEON CORE создаётся процедурными шаблонами и не является профессиональной консультацией, научной экспертизой, диагнозом, назначением лечения, юридическим заключением, финансовой рекомендацией или инженерным расчётом.","AEON CORE content is generated from procedural templates and is not professional advice, scientific expert analysis, a diagnosis, medical treatment, a legal opinion, financial advice, or an engineering calculation."],["2. Проверка фактов.","2. Fact checking."],["Алгоритм не подключён к базе актуальных источников и не проверяет изменения законодательства, медицинских рекомендаций, рыночных данных, стандартов или научных публикаций. Проверяйте значимые утверждения по официальным и первичным источникам.","The algorithm is not connected to a current source database and does not check changes to laws, medical guidance, market data, standards, or scientific publications. Verify important claims against official and primary sources."],["3. Риск использования.","3. Use at your own risk."],["Перед принятием решений учитывайте контекст, ограничения и возможные последствия. Для вопросов, связанных со здоровьем, правом, финансами, безопасностью и инженерными системами, обращайтесь к квалифицированным специалистам.","Consider context, limitations, and possible consequences before making decisions. Consult qualified professionals about health, legal, financial, safety, and engineering matters."],["4. Сохранность.","4. Data preservation."],["Локальные данные зависят от браузерного профиля и состояния устройства. Пользователь отвечает за экспорт резервных копий и сохранение мастер-пароля. Потерянный пароль защищённого архива может сделать данные недоступными.","Local data depends on the browser profile and device state. Users are responsible for exporting backups and keeping the master password safe. Losing the password to a protected archive may make the data inaccessible."],["1. Рекламные интеграции.","1. Advertising integrations."],["В текущем HTML-коде AEON CORE нет встроенных рекламных сетей, рекламных баннеров или рекламных пикселей. Это описание относится к файлу приложения и не исключает собственные механизмы хостинга или платформы размещения.","The current AEON CORE HTML does not include built-in ad networks, advertising banners, or advertising pixels. This describes the application file and does not rule out mechanisms used by the hosting provider or deployment platform."],["2. Аналитика.","2. Analytics."],["Встроенная функциональность не требует сторонних аналитических SDK для генерации текста, графики или музыки. Сервер размещения может вести технические журналы запросов по собственным правилам.","The built-in text, graphics, and audio generation features do not require third-party analytics SDKs. The hosting server may maintain technical request logs under its own policies."],["3. Внешние ссылки.","3. External links."],["При переходе на сторонний сайт действуют его политика конфиденциальности и условия. Не вводите на внешних ресурсах данные, которые не предназначены для передачи им.","When visiting a third-party website, its privacy policy and terms apply. Do not enter data on external sites that is not intended to be shared with them."],["4. Установка как приложения.","4. App installation."],["Поддержка PWA зависит от HTTPS, манифеста, браузера и конфигурации хостинга. Наличие адаптивной вёрстки не гарантирует одинаковую работу на каждом устройстве.","PWA support depends on HTTPS, the manifest, the browser, and hosting configuration. Responsive layout does not guarantee identical behavior on every device."],["Криптография архива.","Archive cryptography."],["В режиме мастер-пароля архив шифруется AES-256-GCM; ключ получается через PBKDF2-SHA-512 с 210 000 итерациями и случайной солью. Для шифрования применяется случайный 96-битный IV.","In master-password mode, the archive is encrypted with AES-256-GCM; the key is derived through PBKDF2-SHA-512 with 210,000 iterations and a random salt. Encryption uses a random 96-bit IV."],["Хранение.","Storage."],["Данные находятся в localStorage текущего браузерного профиля. Без мастер-пароля режим локального ключа не защищает от лица, получившего доступ к профилю или выполняющего код в контексте страницы.","Data is stored in localStorage for the current browser profile. Without a master password, local-key mode does not protect against someone who can access the profile or execute code in the page context."],["Сессия.","Session."],["Сейф поддерживает блокировку после периода бездействия и ограничение последовательных попыток ввода. Отображаемые данные доступны открытой вкладке после расшифровки.","The vault supports automatic locking after inactivity and limits consecutive unlock attempts. After decryption, displayed data is available to the active tab."],["Импорт.","Import."],["Принимаются JSON и AEON; размер файла ограничен 5 МБ. Форматные проверки не гарантируют безопасность устройства и не заменяют отдельную проверку неизвестного файла.","JSON and AEON files are accepted, with a 5 MB file-size limit. Format checks do not guarantee device security or replace separate inspection of an unknown file."],["Пределы модели.","Model limitations."],["Приложение не защищает от вредоносного ПО, компрометации браузера, расширений, доступа к разблокированной вкладке, съёмки экрана, копирования исходного кода или уязвимости в самом приложении.","The application does not protect against malware, browser compromise, extensions, access to an unlocked tab, screen capture, source-code copying, or vulnerabilities in the application itself."],["Размещение.","Hosting."],["Для публичного сайта необходимы HTTPS и корректные серверные HTTP-заголовки безопасности. Meta CSP не заменяет серверную CSP и не может задать frame-ancestors.","A public website requires HTTPS and correctly configured server security headers. A CSP meta tag does not replace a server CSP and cannot set frame-ancestors."],["Аудит.","Audit."],["Независимый аудит безопасности и тестирование на проникновение для этого файла не заявляются.","No independent security audit or penetration test is claimed for this file."]]);
    pairs.push(...[["Расшифровать Сейф","Decrypt vault"],["Ссылка","Link"],["Пустота","Empty archive"],["Сохраните смысловой блок или импортируйте резервную копию в локальную память.","Save an idea block or import a backup into local storage."],["Файл слишком большой: максимальный размер импорта 5 МБ","The file is too large. The maximum import size is 5 MB."],["Поддерживаются только файлы JSON и AEON","Only JSON and AEON files are supported."],["Сейф заблокирован • Сначала откройте его","The vault is locked. Unlock it first."],["Запись удалена из сейфа","The entry was removed from the vault."],["Студийный блок сохранён в зашифрованный сейф","The Studio block was saved to the encrypted vault."],["Не удалось сохранить студийный блок","Could not save the Studio block."],["Файл не является профилем AEON CORE","The file is not an AEON CORE profile."],["Команда не выполнена","The command could not be completed."],["Материал скопирован","Material copied"],["⚠ КОНТРОЛЬ ЦЕЛОСТНОСТИ: Зафиксировано вмешательство в DOM","⚠ INTEGRITY CHECK: DOM tampering detected"],["СИНТЕЗ СМЫСЛА ⮞","SYNTHESIZE MEANING ⮞"],["КРАТКАЯ СТРУКТУРА","QUICK STRUCTURE"],["Основные идеи текущего блока","Main ideas in the current block"],["Сводка составлена из текущего материала AEON CORE","Summary generated from the current AEON CORE material"],["Закрыть окно","Close window"],["Профиль не найден","Profile not found"]]);
    pairs.push(...[["Лицензия проекта","Project license"]]);
    pairs.push(...[
        ["СРАВНЕНИЕ","COMPARE"],
        ["СРАВНЕНИЕ ВЕРСИЙ ТЕКСТА","TEXT VERSION COMPARISON"],
        ["ВЕРСИЯ A","VERSION A"],
        ["ВЕРСИЯ B","VERSION B"],
        ["Вставьте исходный вариант текста","Paste the original version of the text"],
        ["Вставьте новый вариант текста","Paste the revised version of the text"],
        ["СРАВНИТЬ ВЕРСИИ","COMPARE VERSIONS"],
        ["СКАЧАТЬ ОТЧЁТ","DOWNLOAD REPORT"],
        ["ВВЕДИТЕ ОБА ТЕКСТА","ENTER BOTH TEXTS"],
        ["СХОДСТВО","SIMILARITY"],
        ["ДОБАВЛЕНО СЛОВ","WORDS ADDED"],
        ["УДАЛЕНО СЛОВ","WORDS REMOVED"],
        ["ОБЩИХ СЛОВ","SHARED WORDS"],
        ["ПРОВЕРКА ФАЙЛА","FILE INTEGRITY CHECK"],
        ["ФАЙЛ ДЛЯ ПРОВЕРКИ","FILE TO CHECK"],
        ["ЭТАЛОННЫЙ SHA-256 (НЕОБЯЗАТЕЛЬНО)","EXPECTED SHA-256 (OPTIONAL)"],
        ["Введите ожидаемый SHA-256","Enter the expected SHA-256"],
        ["РАССЧИТАТЬ SHA-256","CALCULATE SHA-256"],
        ["КОПИРОВАТЬ ХЕШ","COPY HASH"],
        ["ОЖИДАЕТ ПРОВЕРКИ","READY TO CHECK"],
        ["ВЫБЕРИТЕ ФАЙЛ","SELECT A FILE"],
        ["ФАЙЛ СЛИШКОМ БОЛЬШОЙ","FILE IS TOO LARGE"],
        ["WEB CRYPTO НЕДОСТУПЕН","WEB CRYPTO IS UNAVAILABLE"],
        ["НЕВЕРНЫЙ ФОРМАТ ЭТАЛОННОГО ХЕША","INVALID EXPECTED HASH FORMAT"],
        ["ВЫЧИСЛЕНИЕ...","CALCULATING..."],
        ["ХЕШ ГОТОВ","HASH READY"],
        ["СОВПАДАЕТ","MATCHES"],
        ["НЕ СОВПАДАЕТ","DOES NOT MATCH"],
        ["СНАЧАЛА РАССЧИТАЙТЕ ХЕШ","CALCULATE THE HASH FIRST"],
        ["ХЕШ СКОПИРОВАН","HASH COPIED"],
        ["НЕ УДАЛОСЬ СКОПИРОВАТЬ ХЕШ","COULD NOT COPY HASH"],
        ["СНАЧАЛА СРАВНИТЕ ТЕКСТЫ","COMPARE THE TEXTS FIRST"]
    ]);
    pairs.push(...[["ЛОКАЛЬНАЯ СТУДИЯ","LOCAL CREATIVE STUDIO"],["ФАЙЛ НЕ ОТПРАВЛЯЕТСЯ НА СЕРВЕР · 100 MB MAX","FILE IS PROCESSED LOCALLY · 100 MB MAX"],["⟁ ЗАЩИТА ЯДРА: Используйте легальный экспорт постера","⟁ CORE PROTECTION: Use the permitted poster export"],["Текст скопирован с цифровой подписью ядра","Text copied with the core attribution mark"],["Громкость музыки:","Music volume:"],["СЕЙЧАС ИГРАЕТ:","NOW PLAYING:"],["ПАУЗА:","PAUSED:"],["Продолжить генеративную музыку","Resume generative music"],["Новая уникальная композиция запущена","A new unique composition has started"],["Музыка приостановлена","Music paused"],["Генеративная музыка продолжена","Generative music resumed"],["Не удалось запустить аудио. Проверьте поддержку Web Audio API","Could not start audio. Check Web Audio API support"],["Авто-синтез остановлен","Automatic synthesis stopped"],["Авто-синтез запущен (9 сек)","Automatic synthesis started (9 sec)"],["Браузер не разрешил продолжить воспроизведение","The browser did not allow audio playback to resume"],["Создана новая музыкальная композиция","A new musical composition has been created"],["НЕБУЛА","NEBULA"],["ХРУСТАЛЬ","CRYSTAL"],["НОКТЮРН","NOCTURNE"],["ОРБИТА","ORBIT"],["ЗАТМЕНИЕ","ECLIPSE"],["АВРОРА","AURORA"],["МОНОЛИТ","MONOLITH"],["ПРИЛИВ","TIDE"],["МИНИМАЛ","MINIMAL"],["АМБИЕНТ","AMBIENT"],["ПОЛИРИТМ","POLYRHYTHM"],["ГЛАСС","GLASS"],["СОЛЯРИС","SOLARIS"],["КРИСТАЛЛ","CRYSTAL"],["ТЕМПОРАЛ","TEMPORAL"],["ЭФИР","AETHER"],["ПУЛЬСАР","PULSAR"],["ЛАБИРИНТ","LABYRINTH"],["Закрепить или открепить текстовую панель","Pin or unpin the text panel"],["⌖ ТЕКСТ ЗАКРЕПЛЁН","⌖ TEXT PINNED"],["⌖ ЗАКРЕПИТЬ ТЕКСТ","⌖ PIN TEXT"],["Открепить текстовую панель","Unpin the text panel"],["Закрепить текстовую панель при прокрутке","Keep the text panel pinned while scrolling"],["ЛОКАЛЬНЫЙ ПРОФИЛЬ","LOCAL PROFILE"],["Настройки и архив сохраняются в хранилище текущего браузера","Settings and archive are stored in this browser"],["НАСТРОЙКИ СОХРАНЯЮТСЯ","SETTINGS ARE SAVED"],["ХРАНИЛИЩЕ НЕДОСТУПНО","STORAGE UNAVAILABLE"],["Настройки и архив сохраняются локально в этом браузере","Settings and archive are saved locally in this browser"],["Браузер запретил запись в локальное хранилище","The browser blocked local storage writes"],["Браузер не сохранил отметку об авторских правах. После очистки страницы потребуется подтвердить её снова.","The browser could not save the copyright acknowledgement. You will need to confirm it again after clearing site data."],["ПРОДОЛЖИТЬ В AEON CORE","CONTINUE TO AEON CORE"],["ОБЫЧНЫЙ ВИД","NORMAL VIEW"],["ФОКУС","FOCUS"],["СЛУШАТЬ","LISTEN"],["ОСТАНОВИТЬ","STOP"],["исходный","original"],["Размер текста восстановлен","Text size restored"],["Режим сосредоточенного чтения включён","Focused reading mode enabled"],["Обычный вид восстановлен","Normal view restored"],["Озвучивание не поддерживается этим браузером","Speech is not supported by this browser"],["Озвучивание остановлено","Speech stopped"],["Сначала создайте смысловой блок","Generate an idea block first"],["Сначала добавьте заметку","Add a note first"],["Заметка скопирована","Note copied"],["Клавиши","Shortcuts"],["Горячие клавиши","Keyboard shortcuts"],["Палитра команд","Command palette"],["Следующий синтез","Next generation"],["Предыдущий блок","Previous block"],["Дзен-режим","Zen mode"],["Сохранить блок","Save block"],["Скопировать ссылку","Copy link"],["Закрыть окно","Close window"],["Команды не найдены. Попробуйте другое название.","No commands found. Try another name."],["Безопасная копия настроек сохранена","A safe copy of the settings was saved"],["Открыть ядро","Open core"],["Главный генератор, текст и визуальная композиция","Main generator, text, and visual composition"],["Открыть студию","Open studio"],["Универсальная генерация материалов","Universal content generation"],["Открыть архив","Open archive"],["Сохранённые материалы и поиск","Saved materials and search"],["Открыть безопасность","Open security"],["Политики, сейф и состояние браузера","Policies, vault, and browser status"],["Создать новый смысл","Create a new idea"],["Сгенерировать следующий блок","Generate the next block"],["Включить или остановить авто-синтез","Toggle automatic synthesis"],["Переключить автоматическую генерацию","Toggle automatic generation"],["Переключить музыку","Toggle music"],["Включить или приостановить генеративный звук","Start or pause generative audio"],["Переключить Дзен-режим","Toggle Zen mode"],["Убрать лишние элементы для сосредоточения","Hide distractions to focus"],["Открыть сейф","Open the vault"],["Управление мастер-паролем и зашифрованным архивом","Manage the master password and encrypted archive"],["Экспортировать настройки","Export settings"],["Сохранить безопасную копию предпочтений в JSON","Save a safe copy of preferences as JSON"],["Импортировать настройки","Import settings"],["Восстановить профиль из ранее созданного JSON","Restore a profile from a previous JSON file"],["Открыть режим чтения","Open reading mode"],["Крупный шрифт, интервал и чистое отображение материала","Larger type, spacing, and a clean reading layout"],["НАВИГАЦИЯ","NAVIGATION"],["ЯДРО","CORE"],["ЗВУК И ВИД","AUDIO AND DISPLAY"],["БЕЗОПАСНОСТЬ","SECURITY"],["ПРОФИЛЬ","PROFILE"],["ЧТЕНИЕ","READING"],["Не удалось сохранить заметки: память браузера недоступна","Could not save notes: browser storage is unavailable"],["ОНЛАЙН","ONLINE"],["ОФЛАЙН","OFFLINE"],["ПЛАН ЭССЕ","ESSAY OUTLINE"],["ПЛАН ПРОЕКТА","PROJECT OUTLINE"],["ПЛАН СТАТЬИ","ARTICLE OUTLINE"],["ПЛАН ПРЕЗЕНТАЦИИ","PRESENTATION OUTLINE"],["Свобода выбора в цифровом обществе","Freedom of choice in a digital society"],["Будущее образования","The future of education"],["Этика научных открытий","Ethics of scientific discovery"],["Творчество и технологии","Creativity and technology"],["Человек в эпоху автоматизации","People in an age of automation"],["Память и формирование личности","Memory and personal identity"],["Устойчивое развитие городов","Sustainable urban development"],["Не удалось сохранить черновик генератора","Could not save the generator draft"],["Не удалось сохранить черновик редактора в этом браузере","Could not save the editor draft in this browser"],["Нет текста для копирования","There is no text to copy"],["Заметка сохранена на этом устройстве","The note was saved on this device"],["Удалить заметку «","Delete note “"],["Без названия","Untitled"],["Импортировано заметок:","Notes imported:"],["Не удалось импортировать файл:","Could not import file:"],["Сначала создайте результат","Generate a result first"],["Материал:","Material:"],["Значимые слова не найдены.","No significant words found."],["ФАЙЛ СЛИШКОМ БОЛЬШОЙ","FILE IS TOO LARGE"],["WEB CRYPTO НЕДОСТУПЕН","WEB CRYPTO UNAVAILABLE"],["ВЫЧИСЛЕНИЕ...","CALCULATING..."],["СОВПАДАЕТ","MATCH"],["НЕ СОВПАДАЕТ","DOES NOT MATCH"],["ХЕШ ГОТОВ","HASH READY"],["НЕ УДАЛОСЬ ПРОЧИТАТЬ ФАЙЛ","COULD NOT READ FILE"],["СНАЧАЛА РАССЧИТАЙТЕ ХЕШ","CALCULATE THE HASH FIRST"],["ХЕШ СКОПИРОВАН","HASH COPIED"],["НЕ УДАЛОСЬ СКОПИРОВАТЬ ХЕШ","COULD NOT COPY HASH"],["СРАВНЕНИЕ ВЕРСИЙ ТЕКСТА","TEXT VERSION COMPARISON"],["СХОДСТВО","SIMILARITY"],["УДАЛЕНО СЛОВ","WORDS REMOVED"],["ОБЩИХ СЛОВ","WORDS IN COMMON"],["СНАЧАЛА СРАВНИТЕ ТЕКСТЫ","COMPARE THE TEXTS FIRST"],["Дата проверки:","Check date:"],["Показатели браузера:","Browser indicators:"],["Показатель","Indicator"],["Не определено","Not determined"],["Текст сохранён в TXT","Text saved as TXT"],["Текст скопирован","Text copied"],["Не удалось скопировать текст","Could not copy text"],["Разрешите открытие окна для печати","Allow the print window to open"],["Сначала создайте материал","Create content first"],["Чтение материала","Reading content"],["Закрыть режим чтения","Close reading mode"],["Открыть текст в удобном режиме чтения","Open text in a comfortable reading mode"],["Сохранить сгенерированный текст в TXT","Save generated text as TXT"],["Фокус-сессия завершена. Сделайте небольшой перерыв.","Focus session finished. Take a short break."]]);
    pairs.push(...[["Создать следующую композицию","Create next composition"],["Создать следующую музыкальную композицию","Create next musical composition"],["ТЕМА, ВОПРОС ИЛИ ЗАДАЧА","TOPIC, QUESTION OR TASK"],["Универсальная студия знаний","Universal Knowledge Studio"],["ВЫБЕРИТЕ ОБЛАСТЬ И ТЕМУ","SELECT A SUBJECT AREA AND TOPIC"],["СОЗДАТЬ МАТЕРИАЛ И ОБРАЗ","CREATE CONTENT AND VISUAL"],["Быстрая генерация: Ctrl + Enter (Windows/Linux) или ⌘ + Enter (macOS). Для ответственных тем обязательно проверяйте сведения по актуальным первичным источникам.","Quick generation: Ctrl + Enter (Windows/Linux) or ⌘ + Enter (macOS). For high-impact topics, verify information against current primary sources."],["Создавайте статьи, эссе, учебные материалы, практические руководства и доклады по 23 тематическим направлениям. Настройте аудиторию, цель, формат и контекст; текст и процедурное изображение формируются локальным движком в браузере.","Create articles, essays, learning materials, practical guides, and reports across 23 subject areas. Choose the audience, purpose, format, and context; text and procedural visuals are generated locally in your browser."],["БЫСТРЫЕ ТЕМАТИЧЕСКИЕ ЗАГОТОВКИ","QUICK TOPIC STARTERS"],["Личная библиотека синтезированных материалов. Ищите записи по теме, направлению, авторской метке или ID; создавайте резервные копии и переносите архив между устройствами.","A personal library of generated materials. Search by topic, subject area, author label, or ID; create backups and transfer the archive between devices."],["Сортировка архива","Archive sorting"],["По направлению","By subject area"],["AEON CORE — ОТЧЁТ СОСТОЯНИЯ БЕЗОПАСНОСТИ","AEON CORE — SECURITY STATUS REPORT"],["Ограничения: этот отчёт фиксирует доступность браузерных возможностей и настройки интерфейса. Он не является независимым аудитом, тестом на проникновение или сертификатом безопасности.","Limitations: this report records browser capabilities and interface settings. It is not an independent audit, penetration test, or security certification."],["Хранение: данные сайта находятся в профиле текущего браузера. Резервные копии следует хранить отдельно.","Storage: site data is stored in the current browser profile. Keep backups separately."],["Отчёт о состоянии безопасности сохранён","Security status report saved"],["Главный генератор, текст и визуальная композиция","Main generator, text, and visual composition"],["Универсальная генерация материалов","Universal content generation"],["Сохранённые материалы и поиск","Saved materials and search"],["Политики, сейф и состояние браузера","Policies, vault, and browser status"],["Сгенерировать следующий блок","Generate the next block"],["Переключить автоматическую генерацию","Toggle automatic generation"],["Включить или приостановить генеративный звук","Start or pause generative audio"],["Убрать лишние элементы для сосредоточения","Hide distractions to focus"],["Управление мастер-паролем и зашифрованным архивом","Manage the master password and encrypted archive"],["Сохранить безопасную копию предпочтений в JSON","Save a safe copy of preferences as JSON"],["Восстановить профиль из ранее созданного JSON","Restore a profile from a previous JSON file"],["Крупный шрифт, интервал и чистое отображение материала","Larger type, spacing, and a clean reading layout"],["Не удалось прочитать файл","Could not read file"],["Файл профиля превышает 64 КБ","Profile file exceeds 64 KB"],["Личная библиотека синтезированных материалов. Ищите записи по теме, направлению, авторской метке или ID; создавайте резервные копии и переносите архив между устройствами.","A personal library of generated materials. Search by topic, subject, author label, or ID; create backups and transfer your archive between devices."],["Принцип работы: защита строится вокруг локального шифрования архива и безопасного обращения с браузерным профилем. Состояние индикаторов не является гарантией отсутствия уязвимостей. Для критичных данных используйте специализированные аудированные решения.","How it works: protection is based on local archive encryption and safe handling of the browser profile. Indicator status does not guarantee that the application has no vulnerabilities. Use specialized, independently audited solutions for critical data."],["Тема и направление выбраны","Topic and subject area selected"],["Создать следующую композицию","Create next composition"],["Создать следующую музыкальную композицию","Create next musical composition"],["Дата проверки:","Check date:"],["Показатели браузера:","Browser indicators:"],["Показатель","Indicator"],["Не определено","Not determined"],["Фокус-сессия завершена. Сделайте небольшой перерыв.","Focus session finished. Take a short break."],["Материал скопирован","Content copied"],["Изображение сохранено в PNG","Image saved as PNG"],["Изображение ещё не создано","The image has not been created yet"],["Не удалось подготовить изображение","Could not prepare the image"],["Сначала создайте студийный блок","Create a studio block first"],["В СЕЙФЕ","IN VAULT"],["СОХРАНИТЬ","SAVE"],["☆ СОХРАНИТЬ","☆ SAVE"],["★ В СЕЙФЕ","★ IN VAULT"],["ГОТОВО","READY"],["ГОТОВО •","READY •"],["ГОТОВО • 0 СИМВОЛОВ","READY • 0 CHARACTERS"],["Генеративное изображение AEON CORE","AEON CORE generative artwork"],["Отображение текста","Text display"],["ТЕКСТОВАЯ ПАНЕЛЬ","TEXT PANEL"],["Закрыть панель","Close panel"],["Открыть панель","Open panel"],["Сгенерированный текст","Generated text"],["СОХРАНИТЬ РЕЗУЛЬТАТ В ЗАМЕТКИ","SAVE RESULT TO NOTES"],["РЕЗУЛЬТАТ — МОЖНО РЕДАКТИРОВАТЬ","RESULT — EDITABLE"],["Копировать результат","Copy result"],["Скачать TXT","Download TXT"],["ОБЛАСТЬ ТЕМЫ","SUBJECT AREA"],["ДЛЯ КОГО ТЕКСТ","TARGET AUDIENCE"],["ЦЕЛЬ МАТЕРИАЛА","CONTENT PURPOSE"],["Начальный уровень","Beginner level"],["Учащийся / студент","Learner / student"],["Профильный читатель","Specialist reader"],["Профессиональный формат","Professional format"],["Понятно объяснить","Explain clearly"],["Изучить тему","Study the topic"],["Разобрать исследование","Analyze research"],["Практическое применение","Practical application"],["Сравнить подходы","Compare approaches"],["Подготовить доклад","Prepare a report"],["Составить план действий","Create an action plan"],["Понятное объяснение","Clear explanation"],["Исследовательский обзор","Research overview"],["Научно-популярный","Popular science"],["Структурированный доклад","Structured report"],["Сначала создайте материал","Create content first"],["Материал создан","Content created"],["Сначала создайте изображение","Create an image first"],["Процедурное изображение сохранено в PNG","Procedural image saved as PNG"],["Здесь появится структурированный материал по выбранной теме и области знаний...","A structured piece of content for the selected topic and subject area will appear here..."],["⟁ ЛОКАЛЬНЫЙ РЕЖИМ","⟁ LOCAL MODE"],["ПОДГОТОВКА МАТЕРИАЛА","PREPARING CONTENT"],["Студия генерации","Generation studio"],["РЕЗУЛЬТАТ ГЕНЕРАЦИИ","GENERATION RESULT"],["СГЕНЕРИРОВАННЫЙ ТЕКСТ","GENERATED TEXT"],["КОПИРОВАТЬ ТЕКСТ","COPY TEXT"],["СОХРАНИТЬ ИЗОБРАЖЕНИЕ","SAVE IMAGE"],["СОХРАНИТЬ В СЕЙФ","SAVE TO VAULT"],["АВТО-СИНТЕЗ","AUTO SYNTHESIS"],["Звук следующей композиции","Next composition sound"],["Музыкальная композиция","Musical composition"],["ВРЕМЯ ЧТЕНИЯ","READING TIME"],["КЛЮЧЕВЫЕ ПОНЯТИЯ","KEY CONCEPTS"],["ПРЕДМЕТНЫЙ КОНТЕКСТ","SUBJECT CONTEXT"],["ПОНЯТИЙНАЯ РАМКА","CONCEPTUAL FRAME"],["МЕТОД И АНАЛИЗ","METHOD AND ANALYSIS"],["ПРИМЕР ИЗ ПРАКТИКИ","PRACTICAL EXAMPLE"],["СМЫСЛ ВИЗУАЛЬНОГО ОБРАЗА","MEANING OF THE VISUAL"],["ВОПРОС ДЛЯ ПРОВЕРКИ ПОНИМАНИЯ","COMPREHENSION CHECK QUESTION"],["ГРАНИЦЫ И ОГРАНИЧЕНИЯ","SCOPE AND LIMITATIONS"],["ВИЗУАЛЬНАЯ ИНТЕРПРЕТАЦИЯ •","VISUAL INTERPRETATION •"],["Композиция","Composition"],["Сначала создайте текст","Create text first"],["Создана новая музыкальная композиция","A new musical composition has been created"],["Слишком много попыток. Повторите через","Too many attempts. Try again in"],["сек.","sec."],["Проверка локальной конфигурации обновлена","Local configuration check updated"],["Проверка локального хранилища","Local storage check"],["Параметры сохранены","Settings saved"],["Нет материала для сравнения","There is no content to compare"]]);
    pairs.push(...[
        ['РЕЖИМ ЧТЕНИЯ','READING MODE'],
        ['А− МЕНЬШЕ','A− SMALLER'],
        ['А+ БОЛЬШЕ','A+ LARGER'],
        ['ИНТЕРВАЛ','LINE SPACING'],
        ['ПЕЧАТЬ','PRINT'],
        ['Текст отображается с сохранением абзацев и переносов строк.','Text is displayed with paragraphs and line breaks preserved.'],
        ['Кнопка ИНСТРУМЕНТЫ','TOOLS button'],
        ['→ / Пробел','→ / Space']
    ]);
    pairs.push(...[
        ['СЛОВА','WORDS'],
        ['СИМВОЛЫ','CHARACTERS'],
        ['АБЗАЦЫ','PARAGRAPHS'],
        ['символов','characters'],
        ['Чтение материала','Reading material'],
        ['AEON CORE — материал','AEON CORE — material'],
        ['Уточняйте тему конкретным вопросом, периодом, регионом или аудиторией. Чем яснее исходная задача, тем последовательнее получится материал.','Make the topic more specific with a question, time period, region, or audience. The clearer the initial task, the more coherent the result.']
    ]);
    pairs.push(...[
        ['ИНСТРУМЕНТЫ','TOOLS'],
        ['ФОРМАТ МАТЕРИАЛА','CONTENT FORMAT'],
        ['До 4000 символов. Ссылки и сведения из этого поля включаются как предоставленный контекст, а не как проверенные источники.','Up to 4,000 characters. Links and details entered here are treated as supplied context, not as verified sources.'],
        ['AEON CORE собирает материалы из встроенных предметных шаблонов, терминологических рамок и процедурных вариаций. Текст помогает организовать тему, но не выполняет поиск в интернете, не проверяет свежесть сведений и не создаёт библиографию автоматически. Для медицины, права, финансов и других ответственных областей предусмотрены отдельные ограничения и напоминания о проверке.','AEON CORE assembles material from built-in subject templates, terminology frameworks, and procedural variations. The text helps organize a topic, but it does not search the internet, verify whether information is current, or create a bibliography automatically. Additional limitations and verification reminders apply to medicine, law, finance, and other high-impact fields.']
    ]);
    const dictionary = new Map(pairs);
    const reverseDictionary = new Map();
    for (const [ru,en] of pairs) if (!reverseDictionary.has(en)) reverseDictionary.set(en,ru);
    const fragments = [
        ['КЛЮЧ К КОМПОЗИЦИИ','COMPOSITION KEY'],
        ['ВИЗУАЛЬНАЯ ИНТЕРПРЕТАЦИЯ','VISUAL INTERPRETATION'],
        ['АРХЕТИП:','ARCHETYPE:'],
        ['ЭНТРОПИЯ:','ENTROPY:'],
        ['Школа:','School:'],
        ['КОНТЕКСТ','CONTEXT'],
        ['ТЕЗИС:','THESIS:'],
        ['АНТИТЕЗИС:','ANTITHESIS:'],
        ['СИНТЕЗ:','SYNTHESIS:'],
        ['URI:','URI:'],
        ['СИМВ.','CHARS'],
        ['ВНУТРЕННЯЯ МАРКИРОВКА','INTERNAL LABEL'],
        ['ГОТОВО','READY'],
        ['СИМВОЛОВ','CHARACTERS'],
        ['слов','words'],
        ['мин','min'],
        ['Заметка привязана к ID текущего блока.','This note is linked to the current block ID.'],
        ['ТЕМА:','TOPIC:'],
        ['ОБЛАСТЬ:','AREA:'],
        ['ЦЕЛЬ:','PURPOSE:'],
        ['АУДИТОРИЯ:','AUDIENCE:'],
        ['По запросу «','No entries found for “'],
        ['» в локальной памяти ничего не найдено.','” in local storage.'],
        ['Образ интерпретирует понятие «','The image interprets “'],
        ['» в смысловом поле «','” within the semantic field “'],
        ['». Геометрия переводит абстрактную тему в систему визуальных отношений, акцентов и направлений.','”. Geometry translates the abstract topic into a system of visual relationships, accents, and directions.'],
        ['симв.','chars'],
        ['Следующая итерация','Next iteration']
    ];
    fragments.sort((a,b) => b[0].length - a[0].length);
    const reverseFragments = fragments.map(([ru,en]) => [en,ru]).sort((a,b) => b[0].length - a[0].length);
    const replaceFragments = (value, list) => {
        let next = value;
        for (const [from,to] of list) next = next.replaceAll(from,to);
        return next;
    };
    const phrase = (value,target = language) => {
        const original = String(value ?? '');
        const trimmed = original.trim();
        if (target === 'en') {
            if (dictionary.has(trimmed)) return original.replace(trimmed,dictionary.get(trimmed));
            return replaceFragments(original,fragments);
        }
        if (reverseDictionary.has(trimmed)) return original.replace(trimmed,reverseDictionary.get(trimmed));
        return replaceFragments(original,reverseFragments);
    };
    const skipNode = node => {
        const parent = node.parentElement;
        return !parent || !!parent.closest('script,style,textarea,input,code,pre,svg,[contenteditable="true"]');
    };
    const translateNode = node => {
        if (skipNode(node)) return;
        const next = phrase(node.nodeValue);
        if (next !== node.nodeValue) node.nodeValue = next;
    };
    const translateAttributes = element => {
        if (!(element instanceof Element)) return;
        if (element.matches('script,style,code,pre,[contenteditable="true"]')) return;
        for (const name of ['placeholder','title','aria-label','aria-description','aria-valuetext','alt','data-topic']) {
            if (element.hasAttribute(name)) {
                const value = element.getAttribute(name);
                const next = phrase(value);
                if (next !== value) element.setAttribute(name,next);
            }
        }
        if (element.tagName === 'INPUT' && ['button','submit','reset'].includes(element.type) && element.hasAttribute('value')) {
            const value = element.getAttribute('value');
            const next = phrase(value);
            if (next !== value) element.setAttribute('value',next);
        }
        if (element.tagName === 'OPTION' && element.textContent) element.textContent = phrase(element.textContent);
    };
    const translateElement = element => {
        if (!(element instanceof Element)) return;
        if (element.matches('script,style,code,pre,[contenteditable="true"]')) return;
        translateAttributes(element);
        element.querySelectorAll('*').forEach(translateAttributes);
        const walker = document.createTreeWalker(element,NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) translateNode(node);
    };
    let preference = document.documentElement.lang === 'en' ? 'en' : 'ru';
    const effectiveLanguage = () => preference;
    let language = preference;
    const select = document.createElement('select');
    select.id = 'aeon-language-switcher';
    select.setAttribute('aria-label','Language / Язык');
    select.innerHTML = '<option value="ru">РУССКИЙ</option><option value="en">ENGLISH</option>';
    select.value = preference;
    const trigger = document.getElementById('aeon-toolbox-open') || document.getElementById('aeon-command-trigger');
    if (trigger) trigger.insertAdjacentElement('afterend',select);
    const apply = next => {
        language = next;
        window.AEON_LANG = language;
        document.documentElement.lang = language;
        document.documentElement.dataset.language = language;
        const russianOption = select.querySelector('option[value="ru"]');
        const englishOption = select.querySelector('option[value="en"]');
        if (russianOption) russianOption.textContent = language === 'en' ? 'RUSSIAN' : 'РУССКИЙ';
        if (englishOption) englishOption.textContent = 'ENGLISH';
        document.title = language === 'en' ? 'AEON CORE | Creative Knowledge Studio' : 'AEON CORE | НЕРАЗРУШИМОЕ ЯДРО';
        const description = language === 'en'
            ? 'AEON CORE — a local creative workspace for ideas, text, visual art, music, and personal archives.'
            : 'AEON CORE — автономная студия смыслов, текста, генеративного искусства и локального архива.';
        document.querySelectorAll('meta[name="description"],meta[property="og:description"]').forEach(meta => meta.setAttribute('content',description));
        const keywords = document.querySelector('meta[name="keywords"]');
        if (keywords) keywords.setAttribute('content',language === 'en' ? 'philosophy, idea generator, procedural generation, generative art, local archive, privacy, text studio' : 'философия, генератор смыслов, процедурная генерация, генеративное искусство, локальный архив, приватность, студия текста');
        const ogTitle = document.querySelector('meta[property="og:title"]');
        if (ogTitle) ogTitle.setAttribute('content',language === 'en' ? 'AEON CORE — Local Creative Workspace' : 'AEON CORE — Локальная творческая среда');
        const ogLocale = document.querySelector('meta[property="og:locale"]');
        if (ogLocale) ogLocale.setAttribute('content',language === 'en' ? 'en_US' : 'ru_RU');
        const nodes = document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
        let node;
        while ((node = nodes.nextNode())) translateNode(node);
        document.querySelectorAll('[placeholder],[title],[aria-label],[aria-description],[aria-valuetext],[alt],[data-topic],input[type="button"],input[type="submit"],input[type="reset"]').forEach(translateElement);
        select.setAttribute('aria-label',language === 'en' ? 'Site language' : 'Язык сайта');
        select.title = language === 'en' ? 'Choose the website language' : 'Выберите язык сайта';
        const licenseLink = document.getElementById('aeon-license-link');
        if (licenseLink) {
            licenseLink.href = language === 'en' ? '../LICENSE' : '../LICENSE.ru.md';
            licenseLink.textContent = language === 'en' ? 'Project license' : 'Лицензия проекта';
        }
        if (typeof window.AEON_REFRESH_LANGUAGE === 'function') window.AEON_REFRESH_LANGUAGE(language);
        window.dispatchEvent(new CustomEvent('aeon:languagechange',{detail:{language,preference}}));
        revealPage();
    };
    const revealPage = () => {
        const root = document.documentElement;
        if (!root.classList.contains('aeon-language-pending')) return;
        const core = document.getElementById('core-render');
        if (!core) {
            requestAnimationFrame(() => root.classList.remove('aeon-language-pending'));
            return;
        }
        let observer = null;
        let fallback = null;
        let finished = false;
        const finish = () => {
            if (finished) return;
            finished = true;
            observer?.disconnect();
            if (fallback !== null) clearTimeout(fallback);
            requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('aeon-language-pending')));
        };
        if (core.childElementCount > 0) {
            finish();
            return;
        }
        observer = new MutationObserver(() => {
            if (core.childElementCount > 0) finish();
        });
        observer.observe(core,{childList:true});
        fallback = window.setTimeout(finish,5000);
    };
    const observer = new MutationObserver(records => {
        const addedElements = new Set();
        const addedTextNodes = new Set();
        const changedAttributes = new Set();
        for (const record of records) {
            if (record.type === 'characterData') translateNode(record.target);
            if (record.type === 'childList') for (const node of record.addedNodes) {
                if (node.nodeType === Node.TEXT_NODE) addedTextNodes.add(node);
                else if (node.nodeType === Node.ELEMENT_NODE) addedElements.add(node);
            }
            if (record.type === 'attributes') changedAttributes.add(record.target);
        }
        for (const element of addedElements) {
            let parent = element.parentElement;
            let nested = false;
            while (parent) {
                if (addedElements.has(parent)) {
                    nested = true;
                    break;
                }
                parent = parent.parentElement;
            }
            if (!nested) translateElement(element);
        }
        addedTextNodes.forEach(translateNode);
        changedAttributes.forEach(translateAttributes);
    });
    observer.observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['placeholder','title','aria-label','aria-description','aria-valuetext','alt','data-topic']});
    const openLanguage = value => {
        preference = value === 'en' ? 'en' : 'ru';
        const basePath = location.pathname.replace(/(?:ru|en)\/?$/, '');
        location.assign(basePath + preference + '/');
    };
    select.addEventListener('change',() => openLanguage(select.value));
    window.AEON_TRANSLATE = phrase;
    window.AEON_SET_LANGUAGE = value => openLanguage(value);
    apply(effectiveLanguage());
})();
