
(() => {
    const topic = document.getElementById('studio-topic');
    const studioLead = document.querySelector('#studio .studio-lead');
    const updateStudioLead = () => {
        if (!studioLead) return;
        studioLead.textContent = window.AEON_LANG === 'en' || document.documentElement.lang === 'en'
            ? 'Create articles, essays, learning materials, practical guides, and reports across 23 subject areas. Set the audience, purpose, format, and context; text and procedural visuals are generated locally in your browser.'
            : 'Создавайте статьи, эссе, учебные материалы, практические руководства и доклады по 23 тематическим направлениям. Настройте аудиторию, цель, формат и контекст; текст и процедурное изображение формируются локальным движком в браузере.';
    };
    updateStudioLead();
    window.addEventListener('aeon:languagechange', updateStudioLead);
    const controls = document.querySelector('.studio-controls');
    if (topic && controls && !document.getElementById('aeon-quick-prompts')) {
        const details = document.createElement('details');
        details.id = 'aeon-quick-prompts';
        details.className = 'aeon-quick-prompts';
        details.innerHTML = `<summary>БЫСТРЫЕ ТЕМАТИЧЕСКИЕ ЗАГОТОВКИ</summary><div class="aeon-quick-prompt-list"><button type="button" class="aeon-quick-prompt" data-category="philosophy" data-topic="Свобода и ответственность человека">ФИЛОСОФИЯ</button><button type="button" class="aeon-quick-prompt" data-category="medicine" data-topic="Как организм поддерживает внутреннее равновесие">МЕДИЦИНА</button><button type="button" class="aeon-quick-prompt" data-category="science" data-topic="Как научная гипотеза проходит проверку">НАУКА</button><button type="button" class="aeon-quick-prompt" data-category="psychology" data-topic="Внимание, память и формирование привычек">ПСИХОЛОГИЯ</button><button type="button" class="aeon-quick-prompt" data-category="technology" data-topic="Человек и интеллектуальные технологии">ТЕХНОЛОГИИ</button><button type="button" class="aeon-quick-prompt" data-category="history" data-topic="Как исторический контекст меняет общество">ИСТОРИЯ</button><button type="button" class="aeon-quick-prompt" data-category="ecology" data-topic="Устойчивость экосистем и влияние человека">ЭКОЛОГИЯ</button><button type="button" class="aeon-quick-prompt" data-category="art" data-topic="Геометрия, свет и восприятие формы">ИСКУССТВО</button></div>`;
        topic.insertAdjacentElement('afterend', details);
        details.addEventListener('click', event => {
            const button = event.target.closest('[data-topic]');
            if (!button) return;
            topic.value = button.dataset.topic;
            const category = document.getElementById('studio-category');
            if (category) category.value = button.dataset.category;
            topic.focus();
            if (typeof showToast === 'function') showToast('Тема и направление выбраны');
        });
    }
    const archive = document.getElementById('archive');
    const archiveHeader = archive?.querySelector('.archive-header');
    if (archive && archiveHeader && !document.getElementById('aeon-archive-summary')) {
        const intro = document.createElement('p');
        intro.className = 'aeon-section-intro';
        intro.textContent = 'Личная библиотека синтезированных материалов. Ищите записи по теме, направлению, авторской метке или ID; создавайте резервные копии и переносите архив между устройствами.';
        archiveHeader.insertAdjacentElement('afterend', intro);
    }
    const toolbar = document.getElementById('archive-toolbar');
    if (toolbar && !document.getElementById('aeon-archive-sort')) {
        const select = document.createElement('select');
        select.id = 'aeon-archive-sort';
        select.className = 'aeon-archive-sort';
        select.setAttribute('aria-label','Сортировка архива');
        select.innerHTML = '<option value="newest">Сначала новые</option><option value="oldest">Сначала старые</option><option value="domain">По направлению</option>';
        toolbar.appendChild(select);
        select.addEventListener('change', () => {
            if (typeof db === 'undefined' || !Array.isArray(db)) return;
            const time = item => Date.parse(item.savedAt || item.createdAt || '') || 0;
            if (select.value === 'newest') db.sort((a,b) => time(a) - time(b));
            if (select.value === 'oldest') db.sort((a,b) => time(b) - time(a));
            if (select.value === 'domain') db.sort((a,b) => String(a.domain || '').localeCompare(String(b.domain || ''), 'ru'));
            if (typeof drawLib === 'function') drawLib();
        });
    }
    const security = document.getElementById('security-center');
    const securityHeading = security?.querySelector('.security-heading');
    if (security) {
        const grid = security.querySelector('.security-content-grid');
        if (grid && document.documentElement.lang !== 'en') {
            grid.innerHTML = `<article class="security-card"><span class="security-card-index">01 / КРИПТОГРАФИЯ</span><h3>Защищённый режим архива</h3><p>При включённом мастер-пароле архив шифруется алгоритмом AES-256-GCM. Ключ выводится из мастер-пароля с помощью PBKDF2-SHA-512 с 210 000 итерациями. Для контейнера используются случайная соль и 96-битный вектор инициализации. Аутентификационный тег GCM позволяет обнаружить изменение зашифрованных данных при расшифровке.</p><p>Мастер-пароль не сохраняется приложением в открытом виде. Если пароль утерян, приложение не располагает серверной копией ключа и не может восстановить содержимое зашифрованного архива.</p></article><article class="security-card"><span class="security-card-index">02 / ЛОКАЛЬНОЕ ХРАНЕНИЕ</span><h3>Где находятся данные</h3><p>Архив, настройки, отметка ознакомления с условиями и заметки размещаются в хранилищах текущего браузерного профиля на устройстве. Настройки и заметки не являются частью шифрованного архива, если отдельно не сохранены в сейфе.</p><p>Очистка данных сайта, использование приватного режима, сброс профиля, синхронизация браузера или удаление браузера могут изменить доступность локальных записей. Делайте резервные копии и проверяйте их восстановление.</p></article><article class="security-card"><span class="security-card-index">03 / УПРАВЛЕНИЕ ДОСТУПОМ</span><h3>Мастер-пароль и блокировка</h3><p>Мастер-пароль защищает содержимое архивного контейнера в защищённом режиме. После периода бездействия открытый сейф автоматически блокируется. Дополнительно предусмотрена временная пауза после серии неудачных попыток разблокировки.</p><p>После разблокировки данные, необходимые для отображения, доступны текущей вкладке. Поэтому следует блокировать сейф при уходе от устройства и защищать сам браузерный профиль.</p></article><article class="security-card"><span class="security-card-index">04 / ИМПОРТ И ЭКСПОРТ</span><h3>Файлы и резервные копии</h3><p>Импорт принимает файлы JSON и AEON размером не более 5 МБ. Данные проходят проверку формата и структуры перед добавлением в архив. Такая проверка снижает вероятность ошибок обработки, но не является антивирусным сканированием.</p><p>Экспортированные файлы сохраняются вне контроля приложения. Храните резервные копии в защищённом месте и не открывайте неизвестные файлы. Шифрованную копию проверяйте тестовым восстановлением.</p></article><article class="security-card"><span class="security-card-index">05 / ЛОКАЛЬНАЯ ГЕНЕРАЦИЯ</span><h3>Обработка темы и материалов</h3><p>Тексты, процедурные изображения и музыкальные последовательности формируются встроенными алгоритмами в браузере. Встроенный генератор не отправляет пользовательскую тему на внешний ИИ API и не выполняет автоматический поиск по интернету.</p><p>При переходе по внешней ссылке пользователь покидает приложение. Хостинг сайта может вести технические журналы запросов по собственной конфигурации и политике.</p></article><article class="security-card"><span class="security-card-index">06 / МОДЕЛЬ УГРОЗ</span><h3>Что защищает приложение и чего не гарантирует</h3><p>Мастер-пароль и AES-GCM предназначены для защиты сохранённого архива от чтения без пароля и выявления изменений контейнера. Ограничения импорта и проверка структуры помогают безопаснее обрабатывать входящие данные.</p><p>Приложение не защищает от вредоносного ПО, компрометации устройства или браузера, вредоносных расширений, уязвимостей в самом коде, доступа к разблокированной сессии, DevTools, копирования исходного кода, скриншотов или записи экрана. Клиентский HTML не является DRM-системой.</p></article><article class="security-card"><span class="security-card-index">07 / ПУБЛИКАЦИЯ</span><h3>Настройки сервера и HTTPS</h3><p>Для публичного размещения используйте HTTPS и настройте серверные заголовки Content-Security-Policy, X-Content-Type-Options: nosniff, Referrer-Policy и Permissions-Policy. Директива frame-ancestors задаётся через HTTP-заголовок CSP; мета-тег HTML не заменяет эту настройку.</p><p>Перед публикацией проверьте разрешённые источники скриптов, стилей, изображений и соединений, обновите серверное окружение и исключите неиспользуемые сторонние компоненты.</p></article><article class="security-card"><span class="security-card-index">08 / ПРОВЕРКА И ОГРАНИЧЕНИЯ</span><h3>Статус не равен аудиту</h3><p>Панель состояния показывает доступность Web Crypto, локального хранилища, защищённого контекста и состояние сейфа в данном браузере. Зелёный индикатор означает доступность отдельной функции, а не подтверждение полной безопасности сайта.</p><p>Независимый аудит безопасности и тестирование на проникновение для этой сборки не заявляются. Не используйте сайт как единственное хранилище данных, для которых требуется сертифицированная или независимо аудированная система.</p></article>`;
        }
        if (!security.querySelector('.aeon-security-note')) {
            const note = document.createElement('div');
            note.className = 'aeon-security-note';
            note.innerHTML = document.documentElement.lang === 'en' ? '<strong>How it works:</strong> protection is based on local archive encryption and safe handling of the browser profile. Indicator status does not guarantee that the application has no vulnerabilities. Use specialized, independently audited solutions for critical data.' : '<strong>Принцип работы:</strong> защита строится вокруг локального шифрования архива и безопасного обращения с браузерным профилем. Состояние индикаторов не является гарантией отсутствия уязвимостей. Для критичных данных используйте специализированные аудированные решения.';
            security.appendChild(note);
        }
    }
    if (security && securityHeading && !document.getElementById('aeon-security-export')) {
        const actions = document.createElement('div');
        actions.className = 'aeon-security-actions';
        const exportButton = document.createElement('button');
        exportButton.type = 'button';
        exportButton.className = 'btn';
        exportButton.id = 'aeon-security-export';
        exportButton.textContent = 'СКАЧАТЬ ОТЧЁТ';
        actions.appendChild(exportButton);
        const refresh = securityHeading.querySelector('#security-refresh');
        securityHeading.appendChild(actions);
        if (refresh) actions.insertBefore(refresh, exportButton);
        exportButton.addEventListener('click', () => {
            const english = window.AEON_LANG === 'en';
            const lines = [english ? 'AEON CORE — SECURITY STATUS REPORT' : 'AEON CORE — ОТЧЁТ СОСТОЯНИЯ БЕЗОПАСНОСТИ',`${english ? 'Check date: ' : 'Дата проверки: '}${new Date().toLocaleString(english ? 'en-US' : 'ru-RU')}`,'',english ? 'Browser indicators:' : 'Показатели браузера:'];
            security.querySelectorAll('.security-status-item').forEach(item => lines.push(`${item.querySelector('span')?.textContent || (english ? 'Indicator' : 'Показатель')}: ${item.querySelector('strong')?.textContent || (english ? 'Not determined' : 'Не определено')}`));
            lines.push('',english ? 'Limitations: this report records browser capabilities and interface settings. It is not an independent audit, penetration test, or security certification.' : 'Ограничения: этот отчёт фиксирует доступность браузерных возможностей и настройки интерфейса. Он не является независимым аудитом, тестом на проникновение или сертификатом безопасности.',english ? 'Storage: site data is stored in the current browser profile. Keep backups separately.' : 'Хранение: данные сайта находятся в профиле текущего браузера. Резервные копии следует хранить отдельно.');
            const blob = new Blob([lines.join('\n')],{type:'text/plain;charset=utf-8'});
            const url = URL.createObjectURL(blob);
            const anchor = document.createElement('a');
            anchor.href = url;
            anchor.download = `AEON_SECURITY_REPORT_${new Date().toISOString().slice(0,10)}.txt`;
            document.body.appendChild(anchor);
            anchor.click();
            anchor.remove();
            setTimeout(() => URL.revokeObjectURL(url),1000);
            if (typeof showToast === 'function') showToast(english ? 'Security status report saved' : 'Отчёт о состоянии безопасности сохранён');
        });
    }
})();
