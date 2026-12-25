
(() => {
    const language=()=>window.AEON_LANG||document.documentElement.lang||'ru';
    const t=(ru,en,uk)=>language()==='en'?en:language()==='uk'?uk:ru;
    const topic = document.getElementById('studio-topic');
    const studioLead = document.querySelector('#studio .studio-lead');
    const updateStudioLead = () => {
        if (!studioLead) return;
        studioLead.textContent = t('Создавайте объяснения, учебные материалы, обзоры, аналитические тексты, доклады и практические руководства по широкому кругу тем. Выберите область, аудиторию и цель — локальный генератор соберёт структурированный материал и смысловую визуальную композицию.','Create explanations, learning materials, reviews, analytical texts, reports, and practical guides across a wide range of topics. Choose a subject area, audience, and purpose; the local generator will assemble structured content and a conceptual visual composition.','Створюйте пояснення, навчальні матеріали, огляди, аналітичні тексти, доповіді та практичні посібники на різноманітні теми. Оберіть галузь, аудиторію й мету — локальний генератор сформує структурований матеріал і концептуальну візуальну композицію.');
    };
    updateStudioLead();
    window.addEventListener('aeon:languagechange', updateStudioLead);
    const controls = document.querySelector('.studio-controls');
    if (topic && controls && !document.getElementById('aeon-quick-prompts')) {
        const details = document.createElement('details');
        details.id = 'aeon-quick-prompts';
        details.className = 'aeon-quick-prompts';
        details.innerHTML = `<summary>${t('БЫСТРЫЕ ТЕМАТИЧЕСКИЕ ЗАГОТОВКИ','QUICK TOPIC STARTERS','ШВИДКІ ЗАГОТОВКИ ТЕМ')}</summary><div class="aeon-quick-prompt-list"><button type="button" class="aeon-quick-prompt" data-category="philosophy" data-topic="${t('Свобода и ответственность человека','Human freedom and responsibility','Свобода та відповідальність людини')}">${t('ФИЛОСОФИЯ','PHILOSOPHY','ФІЛОСОФІЯ')}</button><button type="button" class="aeon-quick-prompt" data-category="medicine" data-topic="${t('Как организм поддерживает внутреннее равновесие','How the body maintains internal balance','Як організм підтримує внутрішню рівновагу')}">${t('МЕДИЦИНА','MEDICINE','МЕДИЦИНА')}</button><button type="button" class="aeon-quick-prompt" data-category="science" data-topic="${t('Как научная гипотеза проходит проверку','How a scientific hypothesis is tested','Як наукову гіпотезу перевіряють')}">${t('НАУКА','SCIENCE','НАУКА')}</button><button type="button" class="aeon-quick-prompt" data-category="psychology" data-topic="${t('Внимание, память и формирование привычек','Attention, memory, and habit formation','Увага, пам’ять і формування звичок')}">${t('ПСИХОЛОГИЯ','PSYCHOLOGY','ПСИХОЛОГІЯ')}</button><button type="button" class="aeon-quick-prompt" data-category="technology" data-topic="${t('Человек и интеллектуальные технологии','People and intelligent technologies','Людина та інтелектуальні технології')}">${t('ТЕХНОЛОГИИ','TECHNOLOGY','ТЕХНОЛОГІЇ')}</button><button type="button" class="aeon-quick-prompt" data-category="history" data-topic="${t('Как исторический контекст меняет общество','How historical context changes society','Як історичний контекст змінює суспільство')}">${t('ИСТОРИЯ','HISTORY','ІСТОРІЯ')}</button><button type="button" class="aeon-quick-prompt" data-category="ecology" data-topic="${t('Устойчивость экосистем и влияние человека','Ecosystem resilience and human impact','Стійкість екосистем і вплив людини')}">${t('ЭКОЛОГИЯ','ECOLOGY','ЕКОЛОГІЯ')}</button><button type="button" class="aeon-quick-prompt" data-category="art" data-topic="${t('Геометрия, свет и восприятие формы','Geometry, light, and the perception of form','Геометрія, світло та сприйняття форми')}">${t('ИСКУССТВО','ART','МИСТЕЦТВО')}</button></div>`;
        topic.insertAdjacentElement('afterend', details);
        details.addEventListener('click', event => {
            const button = event.target.closest('[data-topic]');
            if (!button) return;
            topic.value = button.dataset.topic;
            const category = document.getElementById('studio-category');
            if (category) category.value = button.dataset.category;
            topic.focus();
            if (typeof showToast === 'function') showToast(t('Тема и направление выбраны','Topic and subject area selected','Тему й напрям обрано'));
        });
    }
    const archive = document.getElementById('archive');
    const archiveHeader = archive?.querySelector('.archive-header');
    if (archive && archiveHeader && !document.getElementById('aeon-archive-summary')) {
        const intro = document.createElement('p');
        intro.className = 'aeon-section-intro';
        intro.textContent = t('Личная библиотека синтезированных материалов. Ищите записи по теме, направлению, авторской метке или ID; создавайте резервные копии и переносите архив между устройствами.','A personal library of generated materials. Search by topic, subject area, author label, or ID; create backups and move the archive between devices.','Особиста бібліотека створених матеріалів. Шукайте записи за темою, напрямом, авторською позначкою або ID; створюйте резервні копії та переносіть архів між пристроями.');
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
            if (select.value === 'domain') db.sort((a,b) => String(a.domain || '').localeCompare(String(b.domain || ''), language()==='uk'?'uk':language()==='en'?'en':'ru'));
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
        if(grid && language()==='uk'){
            const cards=[
                ['01 / КРИПТОГРАФІЯ','Захищений режим архіву','За ввімкненого майстер-пароля архів шифрується алгоритмом AES-256-GCM. Ключ виводиться з майстер-пароля за допомогою PBKDF2-SHA-512 із 210 000 ітераціями. Для контейнера використовуються випадкова сіль і 96-бітний вектор ініціалізації. Тег автентифікації GCM дає змогу виявити зміну зашифрованих даних під час розшифрування.','Майстер-пароль не зберігається застосунком у відкритому вигляді. Якщо пароль втрачено, застосунок не має серверної копії ключа й не може відновити вміст зашифрованого архіву.'],
                ['02 / ЛОКАЛЬНЕ ЗБЕРІГАННЯ','Де містяться дані','Архів, налаштування, позначка ознайомлення з умовами та нотатки розміщуються у сховищах поточного профілю браузера на пристрої. Налаштування й нотатки не є частиною зашифрованого архіву, якщо їх окремо не збережено в сейфі.','Очищення даних сайту, приватний режим, скидання профілю, синхронізація браузера або видалення браузера можуть змінити доступність локальних записів. Створюйте резервні копії та перевіряйте їх відновлення.'],
                ['03 / КЕРУВАННЯ ДОСТУПОМ','Майстер-пароль і блокування','Майстер-пароль захищає вміст архівного контейнера в захищеному режимі. Після періоду бездіяльності відкритий сейф автоматично блокується. Також передбачено тимчасову паузу після серії невдалих спроб розблокування.','Після розблокування дані, потрібні для відображення, доступні поточній вкладці. Тому блокуйте сейф, коли відходите від пристрою, і захищайте сам профіль браузера.'],
                ['04 / ІМПОРТ ТА ЕКСПОРТ','Файли й резервні копії','Імпорт приймає файли JSON та AEON розміром не більш як 5 МБ. Дані проходять перевірку формату й структури перед додаванням до архіву. Така перевірка зменшує ймовірність помилок обробки, але не є антивірусним скануванням.','Експортовані файли зберігаються поза контролем застосунку. Зберігайте резервні копії в захищеному місці та не відкривайте невідомі файли. Зашифровану копію перевіряйте тестовим відновленням.'],
                ['05 / ЛОКАЛЬНА ГЕНЕРАЦІЯ','Обробка тем і матеріалів','Тексти, процедурні зображення та музичні послідовності формуються вбудованими алгоритмами у браузері. Вбудований генератор не надсилає тему користувача до зовнішнього API ШІ й не виконує автоматичного пошуку в інтернеті.','Переходячи за зовнішнім посиланням, користувач залишає застосунок. Хостинг сайту може вести технічні журнали запитів відповідно до власної конфігурації та політики.'],
                ['06 / МОДЕЛЬ ЗАГРОЗ','Що застосунок захищає і чого не гарантує','Майстер-пароль та AES-GCM призначені для захисту збереженого архіву від читання без пароля й виявлення змін контейнера. Обмеження імпорту та перевірка структури допомагають безпечніше обробляти вхідні дані.','Застосунок не захищає від шкідливого програмного забезпечення, компрометації пристрою чи браузера, небезпечних розширень, уразливостей у коді, доступу до розблокованої сесії, DevTools, копіювання вихідного коду, знімків екрана або запису екрана. Клієнтський HTML не є DRM-системою.'],
                ['07 / ПУБЛІКАЦІЯ','Налаштування сервера та HTTPS','Для публічного розміщення використовуйте HTTPS і налаштуйте серверні заголовки Content-Security-Policy, X-Content-Type-Options: nosniff, Referrer-Policy та Permissions-Policy. Директива frame-ancestors задається через HTTP-заголовок CSP; метатег HTML не замінює це налаштування.','Перед публікацією перевірте дозволені джерела скриптів, стилів, зображень і з’єднань, оновіть серверне середовище та вилучіть невикористовувані сторонні компоненти.'],
                ['08 / ПЕРЕВІРКА ТА ОБМЕЖЕННЯ','Статус не дорівнює аудиту','Панель стану показує доступність Web Crypto, локального сховища, захищеного контексту та стан сейфа в цьому браузері. Зелений індикатор означає доступність окремої функції, а не підтвердження повної безпеки сайту.','Незалежний аудит безпеки й тестування на проникнення для цієї збірки не заявляються. Не використовуйте сайт як єдине сховище даних, для яких потрібна сертифікована або незалежно аудована система.']
            ];
            grid.innerHTML=cards.map(([index,title,first,second])=>`<article class="security-card"><span class="security-card-index">${index}</span><h3>${title}</h3><p>${first}</p><p>${second}</p></article>`).join('');
        }
        if (!security.querySelector('.aeon-security-note')) {
            const note = document.createElement('div');
            note.className = 'aeon-security-note';
            note.innerHTML = language()==='en' ? '<strong>How it works:</strong> protection is based on local archive encryption and safe handling of the browser profile. Indicator status does not guarantee that the application has no vulnerabilities. Use specialized, independently audited solutions for critical data.' : language()==='uk' ? '<strong>Як це працює:</strong> захист ґрунтується на локальному шифруванні архіву та безпечному використанні профілю браузера. Стан індикаторів не гарантує відсутності вразливостей у застосунку. Для критично важливих даних використовуйте спеціалізовані рішення, що пройшли незалежний аудит.' : '<strong>Принцип работы:</strong> защита строится вокруг локального шифрования архива и безопасного обращения с браузерным профилем. Состояние индикаторов не является гарантией отсутствия уязвимостей. Для критичных данных используйте специализированные аудированные решения.';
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
        exportButton.textContent = t('СКАЧАТЬ ОТЧЁТ','DOWNLOAD REPORT','ЗАВАНТАЖИТИ ЗВІТ');
        actions.appendChild(exportButton);
        const refresh = securityHeading.querySelector('#security-refresh');
        securityHeading.appendChild(actions);
        if (refresh) actions.insertBefore(refresh, exportButton);
        exportButton.addEventListener('click', () => {
            const lang=language();
            const lines = [t('AEON CORE — ОТЧЁТ СОСТОЯНИЯ БЕЗОПАСНОСТИ','AEON CORE — SECURITY STATUS REPORT','AEON CORE — ЗВІТ ПРО СТАН БЕЗПЕКИ'),`${t('Дата проверки: ','Check date: ','Дата перевірки: ')}${new Date().toLocaleString(lang==='en'?'en-US':lang==='uk'?'uk-UA':'ru-RU')}`,'',t('Показатели браузера:','Browser indicators:','Показники браузера:')];
            security.querySelectorAll('.security-status-item').forEach(item => lines.push(`${item.querySelector('span')?.textContent || t('Показатель','Indicator','Показник')}: ${item.querySelector('strong')?.textContent || t('Не определено','Not determined','Не визначено')}`));
            lines.push('',t('Ограничения: этот отчёт фиксирует доступность браузерных возможностей и настройки интерфейса. Он не является независимым аудитом, тестом на проникновение или сертификатом безопасности.','Limitations: this report records browser capabilities and interface settings. It is not an independent audit, penetration test, or security certification.','Обмеження: цей звіт фіксує доступність можливостей браузера та налаштування інтерфейсу. Він не є незалежним аудитом, тестом на проникнення або сертифікатом безпеки.'),t('Хранение: данные сайта находятся в профиле текущего браузера. Резервные копии следует хранить отдельно.','Storage: site data is stored in the current browser profile. Keep backups separately.','Зберігання: дані сайту містяться у профілі поточного браузера. Резервні копії зберігайте окремо.'));
            const blob = new Blob([lines.join('\n')],{type:'text/plain;charset=utf-8'});
            const url = URL.createObjectURL(blob);
            const anchor = document.createElement('a');
            anchor.href = url;
            anchor.download = `AEON_SECURITY_REPORT_${new Date().toISOString().slice(0,10)}.txt`;
            document.body.appendChild(anchor);
            anchor.click();
            anchor.remove();
            setTimeout(() => URL.revokeObjectURL(url),1000);
            if (typeof showToast === 'function') showToast(t('Отчёт о состоянии безопасности сохранён','Security status report saved','Звіт про стан безпеки збережено'));
        });
    }
})();
