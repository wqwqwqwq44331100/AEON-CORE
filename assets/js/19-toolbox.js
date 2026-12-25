
(() => {
    const $ = (selector, root = document) => root.querySelector(selector);
    const dialog = $('#aeon-toolbox-dialog');
    const trigger = $('#aeon-command-trigger');
    if (!dialog || !trigger || $('#aeon-toolbox-open')) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.id = 'aeon-toolbox-open';
    button.className = 'site-nav-command';
    button.textContent = document.documentElement.lang==='en'?'TOOLS':document.documentElement.lang==='uk'?'ІНСТРУМЕНТИ':'ИНСТРУМЕНТЫ';
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-controls', 'aeon-toolbox-dialog');
    button.setAttribute('aria-expanded', 'false');
    trigger.insertAdjacentElement('afterend', button);
    const topic = $('#aeon-toolbox-topic');
    const format = $('#aeon-toolbox-format');
    const result = $('#aeon-toolbox-result');
    const editor = $('#aeon-toolbox-editor');
    const notesList = $('#aeon-toolbox-notes-list');
    const noteTitle = $('#aeon-toolbox-note-title');
    const noteText = $('#aeon-toolbox-note-text');
    const noteSearch = $('#aeon-toolbox-note-search');
    const network = $('#aeon-toolbox-network');
    const storageKey = 'aeon_core_tool_notes_v1';
    const draftKey = 'aeon_core_editor_draft_v1';
    let focusRemaining = 1500;
    let focusTotal = 1500;
    let focusEndsAt = 0;
    let focusInterval = null;
    let focusRunning = false;
    let noteAutoSaveTimer = null;
    const focusStateKey = 'aeon_core_focus_timer_v1';
    const activeTabKey = 'aeon_core_toolbox_active_tab_v1';
    let lastPersistedFocusRemaining = -1;

    let activeNote = null;
    const readNotes = () => {
        try {
            const data = JSON.parse(localStorage.getItem(storageKey) || '[]');
            return Array.isArray(data) ? data.filter(item => item && typeof item.id === 'string' && typeof item.text === 'string').slice(0, 300) : [];
        } catch (error) {
            return [];
        }
    };
    let notes = readNotes();
    const notify = message => {
        message = typeof window.AEON_TRANSLATE === 'function' ? window.AEON_TRANSLATE(message) : message;
        if (typeof window.showToast === 'function') window.showToast(message);
        else {
            network.textContent = message;
            setTimeout(updateNetwork, 2200);
        }
    };
    const writeNotes = () => {
        try {
            localStorage.setItem(storageKey, JSON.stringify(notes.slice(0, 300)));
            return true;
        } catch (error) {
            notify(local('Не удалось сохранить заметки: память браузера недоступна','Could not save notes: browser storage is unavailable','Не вдалося зберегти нотатки: сховище браузера недоступне'));
            return false;
        }
    };
    const updateNetwork = () => {
        const online = navigator.onLine;
        network.textContent = online ? local('ОНЛАЙН','ONLINE','У МЕРЕЖІ') : local('ОФЛАЙН','OFFLINE','ПОЗА МЕРЕЖЕЮ');
        network.classList.toggle('offline',!online);
    };
    const setPanel = (name,persist = true) => {
        const tabs = Array.from(dialog.querySelectorAll('[data-tool-tab]'));
        const panels = Array.from(dialog.querySelectorAll('[data-tool-panel]'));
        const selectedTab = tabs.find(tab => tab.dataset.toolTab === name);
        const selectedPanel = panels.find(panel => panel.dataset.toolPanel === name);
        if (!selectedTab || !selectedPanel) return false;
        tabs.forEach(tab => {
            const target = panels.find(panel => panel.dataset.toolPanel === tab.dataset.toolTab);
            if (!tab.id) tab.id = 'aeon-tool-tab-' + tab.dataset.toolTab;
            if (target && !target.id) target.id = 'aeon-tool-panel-' + tab.dataset.toolTab;
            tab.setAttribute('aria-selected',String(tab === selectedTab));
            tab.tabIndex = tab === selectedTab ? 0 : -1;
            if (target) tab.setAttribute('aria-controls',target.id);
        });
        panels.forEach(panel => {
            if (!panel.id) panel.id = 'aeon-tool-panel-' + panel.dataset.toolPanel;
            panel.hidden = panel !== selectedPanel;
            const label = tabs.find(tab => tab.dataset.toolTab === panel.dataset.toolPanel);
            panel.setAttribute('role','tabpanel');
            panel.setAttribute('aria-labelledby',label ? label.id : '');
            panel.setAttribute('aria-hidden',String(panel !== selectedPanel));
        });
        if (persist) {
            try {
                localStorage.setItem(activeTabKey,name);
            } catch (error) {}
        }
        return true;
    };
    const restorePanel = () => {
        let saved = '';
        try {
            saved = localStorage.getItem(activeTabKey) || '';
        } catch (error) {}
        const tabs = Array.from(dialog.querySelectorAll('[data-tool-tab]'));
        const target = tabs.find(tab => tab.dataset.toolTab === saved);
        const initial = dialog.querySelector('[data-tool-tab][aria-selected="true"]') || dialog.querySelector('[data-tool-tab]');
        if (target) target.click();
        else if (initial) setPanel(initial.dataset.toolTab,false);
    };
    const language=()=>window.AEON_LANG==='en'?'en':window.AEON_LANG==='uk'?'uk':'ru';
    const english=()=>language()==='en';
    const ukrainian=()=>language()==='uk';
    const local=(ru,en,uk)=>english()?en:ukrainian()?uk:ru;
    const localizeOutput = value => window.AEON_LANG === 'uk' && typeof window.AEON_TRANSLATE === 'function' ? window.AEON_TRANSLATE(value,'uk') : value;
    const cleanTopic = () => topic.value.trim() || local('Исследование человеческого мышления','The future of human thought','Майбутнє людського мислення');
    const titleCase = value => value.charAt(0).toLocaleUpperCase(language()==='en'?'en-US':language()==='uk'?'uk-UA':'ru-RU') + value.slice(1);
    const formats = {
        ru: {
            essay: ['Введение и постановка вопроса', 'Основная идея и ключевые понятия', 'Аргументы и доказательства', 'Альтернативная точка зрения', 'Собственный анализ', 'Вывод и итоговая позиция'],
            research: ['Актуальность темы', 'Цель и задачи исследования', 'Объект, предмет и гипотеза', 'Методы и источники', 'Анализ результатов', 'Ограничения исследования', 'Выводы и направления дальнейшей работы'],
            project: ['Проблема и ожидаемый результат', 'Целевая аудитория', 'Требования и ограничения', 'Этапы реализации', 'Необходимые ресурсы', 'Критерии успешности', 'Риски и способы их уменьшения'],
            article: ['Заголовок и главная мысль', 'Краткий вводный контекст', 'Основные факты и аргументы', 'Примеры и практическое значение', 'Вывод для читателя'],
            presentation: ['Титульный слайд и цель', 'Контекст и проблема', 'Ключевые идеи', 'Примеры и иллюстрации', 'Результаты или выводы', 'Финальный тезис и вопросы']
        },
        uk: {
            essay: ['Вступ і постановка запитання','Основна ідея та ключові поняття','Аргументи й докази','Альтернативна точка зору','Самостійний аналіз','Висновок і підсумкова позиція'],
            research: ['Актуальність теми','Мета й завдання дослідження','Об’єкт, предмет і гіпотеза','Методи та джерела','Аналіз результатів','Обмеження дослідження','Висновки та напрями подальшої роботи'],
            project: ['Проблема й очікуваний результат','Цільова аудиторія','Вимоги та обмеження','Етапи реалізації','Необхідні ресурси','Критерії успіху','Ризики та способи їх зменшення'],
            article: ['Заголовок і головна думка','Короткий вступний контекст','Основні факти й аргументи','Приклади та практичне значення','Висновок для читача'],
            presentation: ['Титульний слайд і мета','Контекст і проблема','Ключові ідеї','Приклади та ілюстрації','Результати або висновки','Підсумкова теза й запитання']
        },
        en: {
            essay: ['Introduction and central question', 'Main idea and key concepts', 'Arguments and supporting evidence', 'Alternative point of view', 'Independent analysis', 'Conclusion and final position'],
            research: ['Why the topic matters', 'Research aim and objectives', 'Subject, scope, and hypothesis', 'Methods and sources', 'Analysis of findings', 'Research limitations', 'Conclusions and further directions'],
            project: ['Problem and intended outcome', 'Target audience', 'Requirements and constraints', 'Implementation stages', 'Required resources', 'Success criteria', 'Risks and mitigation strategies'],
            article: ['Headline and central idea', 'Brief background', 'Main facts and arguments', 'Examples and practical relevance', 'Takeaway for the reader'],
            presentation: ['Title slide and objective', 'Context and problem', 'Key ideas', 'Examples and visuals', 'Results or conclusions', 'Closing point and questions']
        }
    };
    const makePlan = (value, type) => {
        const lang = language();
        const headings = {
            ru: {essay:'ПЛАН ЭССЕ',research:'ПЛАН ИССЛЕДОВАНИЯ',project:'ПЛАН ПРОЕКТА',article:'ПЛАН СТАТЬИ',presentation:'ПЛАН ПРЕЗЕНТАЦИИ'},
            en: {essay:'ESSAY OUTLINE',research:'RESEARCH OUTLINE',project:'PROJECT PLAN',article:'ARTICLE OUTLINE',presentation:'PRESENTATION OUTLINE'},
            uk: {essay:'ПЛАН ЕСЕ',research:'ПЛАН ДОСЛІДЖЕННЯ',project:'ПЛАН ПРОЄКТУ',article:'ПЛАН СТАТТІ',presentation:'ПЛАН ПРЕЗЕНТАЦІЇ'}
        };
        const connection = lang === 'en' ? 'Connection to the topic: ' : lang === 'uk' ? 'Зв’язок із темою: ' : 'Связь с темой: ';
        return [headings[lang][type] || (lang === 'en' ? 'OUTLINE' : lang === 'uk' ? 'ПЛАН' : 'ПЛАН'), titleCase(value), '', ...formats[lang][type].map((item,index) => (index + 1) + '. ' + item + '\n   ' + connection + value + '.')].join('\n');
    };
    const makeTheses = value => {
        if (ukrainian()) return [
            'КЛЮЧОВІ ТЕЗИ', titleCase(value), '',
            '1. Поясніть, чому тема «' + value + '» важлива в сучасному контексті.',
            '2. Визначте основні поняття та уточніть зв’язки між ними.',
            '3. Виокремте причини, механізми й умови досліджуваного явища.',
            '4. Зіставте кілька підходів та проаналізуйте їхні сильні сторони й обмеження.',
            '5. Підкріпіть висновки конкретними прикладами та належними доказами.',
            '6. Сформулюйте практичне значення та запитання для подальшого дослідження.'
        ].join('\n');
        if (english()) return [
            'KEY THESIS POINTS', titleCase(value), '',
            '1. Explain why “' + value + '” matters in the present context.',
            '2. Define the central concepts and clarify how they relate to one another.',
            '3. Identify the causes, mechanisms, and conditions behind the issue.',
            '4. Compare several approaches and examine their strengths and limitations.',
            '5. Support conclusions with concrete examples and relevant evidence.',
            '6. State the practical significance and questions for further inquiry.'
        ].join('\n');
        return [
            'КЛЮЧЕВЫЕ ТЕЗИСЫ', titleCase(value), '',
            '1. Определить, почему тема «' + value + '» важна в современном контексте.',
            '2. Разделить основные понятия и уточнить их значение.',
            '3. Выделить причины, механизмы и условия рассматриваемого явления.',
            '4. Сопоставить несколько подходов и проверить их сильные стороны.',
            '5. Подкрепить выводы конкретными примерами и аргументами.',
            '6. Сформулировать практическое значение и дальнейшие вопросы.'
        ].join('\n');
    };
    const makeQuestions = value => {
        if (ukrainian()) return [
            'ЗАПИТАННЯ ДЛЯ РОЗДУМІВ', titleCase(value), '',
            '1. Як можна точно визначити поняття «' + value + '»?',
            '2. Чому ця тема важлива та для кого?',
            '3. Які чинники сприяли виникненню цієї ситуації?',
            '4. Що найбільше впливає на результат?',
            '5. Які альтернативні погляди варто розглянути?',
            '6. Які докази підтримують або спростовують кожну позицію?',
            '7. Що зміниться, якщо одна з ключових умов буде іншою?',
            '8. Які практичні висновки можна зробити?',
            '9. Які запитання залишаються без відповіді?'
        ].join('\n');
        if (english()) return [
            'QUESTIONS FOR REFLECTION', titleCase(value), '',
            '1. How can “' + value + '” be defined precisely?',
            '2. Why does this topic matter, and to whom?',
            '3. Which factors have contributed to the situation?',
            '4. What has the greatest influence on the outcome?',
            '5. Which alternative perspectives should be considered?',
            '6. What evidence supports or challenges each position?',
            '7. What would change if one key condition were different?',
            '8. Which practical conclusions can be drawn?',
            '9. Which questions remain unanswered?'
        ].join('\n');
        return [
            'ВОПРОСЫ ДЛЯ РАЗМЫШЛЕНИЯ', titleCase(value), '',
            '1. Как можно точно определить понятие «' + value + '»?',
            '2. Почему эта тема важна и для кого?',
            '3. Какие причины привели к возникновению рассматриваемой ситуации?',
            '4. Какие факторы сильнее всего влияют на результат?',
            '5. Какие существуют альтернативные точки зрения?',
            '6. Какие факты подтверждают или опровергают каждую позицию?',
            '7. Что изменится, если изменить одно из ключевых условий?',
            '8. Какие практические выводы можно сделать?',
            '9. Какие вопросы пока остаются без ответа?'
        ].join('\n');
    };
    const randomTopics = {
        ru: ['Сознание и искусственный интеллект','Свобода выбора в цифровом обществе','Будущее образования','Этика научных открытий','Творчество и технологии','Человек в эпоху автоматизации','Память и формирование личности','Устойчивое развитие городов'],
        en: ['Consciousness and artificial intelligence','Freedom of choice in a digital society','The future of education','Ethics of scientific discovery','Creativity and technology','People in an age of automation','Memory and personal identity','Sustainable cities'],
        uk: ['Свідомість і штучний інтелект','Свобода вибору в цифровому суспільстві','Майбутнє освіти','Етика наукових відкриттів','Творчість і технології','Людина в епоху автоматизації','Пам’ять і особиста ідентичність','Сталий розвиток міст']
    };
    const countWords = value => (value.match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu) || []).length;
    const generatorStateKey = 'aeon_core_generator_v1';
    const saveGeneratorState = () => {
        try {
            localStorage.setItem(generatorStateKey, JSON.stringify({topic:topic.value.slice(0,240),format:format.value,result:result.value.slice(0,300000),updatedAt:Date.now()}));
        } catch (error) {
            notify(local('Не удалось сохранить черновик генератора','Could not save the generator draft','Не вдалося зберегти чернетку генератора'));
        }
    };
    try {
        const saved = JSON.parse(localStorage.getItem(generatorStateKey) || 'null');
        if (saved && typeof saved === 'object') {
            if (typeof saved.topic === 'string') topic.value = saved.topic.slice(0,240);
            if (typeof saved.format === 'string' && [...format.options].some(option => option.value === saved.format)) format.value = saved.format;
            if (typeof saved.result === 'string') result.value = saved.result.slice(0,300000);
        }
    } catch (error) {}
    topic.addEventListener('input', saveGeneratorState);
    format.addEventListener('change', saveGeneratorState);
    result.addEventListener('input', saveGeneratorState);
    const saveDraft = () => {
        try {
            localStorage.setItem(draftKey,editor.value);
            return true;
        } catch (error) {
            notify(local('Не удалось сохранить черновик редактора в этом браузере','The editor draft could not be saved in this browser','Не вдалося зберегти чернетку редактора в цьому браузері'));
            return false;
        }
    };
    const updateStats = () => {
        const value = editor.value;
        const words = countWords(value);
        const chars = Array.from(value).length;
        const paragraphs = value.trim() ? value.trim().split(/\n\s*\n/).filter(item => item.trim()).length : 0;
        const sentences = (value.match(/[.!?。！？]+(?=\s|$)/gu) || []).length;
        const minutes = words ? Math.max(1,Math.ceil(words / 180)) : 0;
        const plural = (count,forms) => {
            const last = count % 10;
            const lastTwo = count % 100;
            if (last === 1 && lastTwo !== 11) return forms[0];
            if (last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14)) return forms[1];
            return forms[2];
        };
        const labels = english()
            ? [words + ' words',chars + ' characters',paragraphs + ' paragraphs',sentences + ' sentences',minutes + ' min read']
            : ukrainian()
                ? [words + ' ' + plural(words,['слово','слова','слів']),chars + ' ' + plural(chars,['символ','символи','символів']),paragraphs + ' ' + plural(paragraphs,['абзац','абзаци','абзаців']),sentences + ' ' + plural(sentences,['речення','речення','речень']),minutes + ' хв читання']
                : [words + ' ' + plural(words,['слово','слова','слов']),chars + ' ' + plural(chars,['символ','символа','символов']),paragraphs + ' ' + plural(paragraphs,['абзац','абзаца','абзацев']),sentences + ' ' + plural(sentences,['предложение','предложения','предложений']),minutes + ' мин. чтения'];
        const stats = $('#aeon-toolbox-stats');
        stats.replaceChildren(...labels.map(label => {
            const item = document.createElement('span');
            item.className = 'aeon-toolbox-stat';
            item.textContent = label;
            return item;
        }));
    };
    const downloadText = (value, name) => {
        if (!value.trim()) {
            notify(local('Сначала добавьте текст','Add text first','Спочатку додайте текст'));
            return;
        }
        const blob = new Blob([value], {type:'text/plain;charset=utf-8'});
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = name;
        document.body.append(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    };
    const copyText = async value => {
        if (!value.trim()) {
            notify(local('Нет текста для копирования','There is no text to copy','Немає тексту для копіювання'));
            return;
        }
        try {
            await navigator.clipboard.writeText(value);
            notify(local('Текст скопирован','Text copied','Текст скопійовано'));
        } catch (error) {
            const field = document.createElement('textarea');
            field.value = value;
            field.style.position = 'fixed';
            field.style.opacity = '0';
            document.body.append(field);
            field.select();
            const copied = document.execCommand('copy');
            field.remove();
            notify(copied ? (local('Текст скопирован','Text copied','Текст скопійовано')) : (local('Не удалось скопировать текст','Could not copy the text','Не вдалося скопіювати текст')));
        }
    };
    const formatFocusTime = seconds => {
        const minutes = Math.floor(seconds / 60);
        const rest = seconds % 60;
        return String(minutes).padStart(2,'0') + ':' + String(rest).padStart(2,'0');
    };
    const persistFocusState = () => {
        try {
            localStorage.setItem(focusStateKey,JSON.stringify({total:focusTotal,remaining:focusRemaining,endsAt:focusRunning ? focusEndsAt : 0,running:focusRunning,updatedAt:Date.now()}));
        } catch (error) {}
    };
    const updateFocusDisplay = () => {
        $('#aeon-toolbox-focus-display').textContent = formatFocusTime(focusRemaining);
        $('#aeon-toolbox-focus-progress').style.width = (focusTotal ? Math.max(0,focusRemaining / focusTotal * 100) : 0) + '%';
        $('#aeon-toolbox-focus-start').textContent = focusRunning ? (local('ПАУЗА','PAUSE','ПАУЗА')) : (focusRemaining < focusTotal ? (local('ПРОДОЛЖИТЬ','RESUME','ПРОДОВЖИТИ')) : (local('НАЧАТЬ','START','ПОЧАТИ')));
        $('#aeon-toolbox-focus-status').textContent = focusRemaining === 0
            ? (local('СЕССИЯ ЗАВЕРШЕНА','SESSION COMPLETE','СЕСІЮ ЗАВЕРШЕНО'))
            : focusRunning ? (local('ФОКУС-СЕССИЯ ИДЁТ','FOCUS IN PROGRESS','ФОКУСУВАННЯ ТРИВАЄ')) : (local('ГОТОВ К РАБОТЕ','READY TO FOCUS','ГОТОВІ ДО ФОКУСУВАННЯ'));
    };
    const pauseFocus = () => {
        if (focusInterval) clearInterval(focusInterval);
        focusInterval = null;
        focusRunning = false;
        focusRemaining = Math.max(0,Math.ceil((focusEndsAt - Date.now()) / 1000));
        persistFocusState();
        updateFocusDisplay();
    };
    const tickFocus = () => {
        focusRemaining = Math.max(0,Math.ceil((focusEndsAt - Date.now()) / 1000));
        if (focusRemaining <= 0) {
            pauseFocus();
            focusRemaining = 0;
            persistFocusState();
            updateFocusDisplay();
            notify(local('Фокус-сессия завершена. Сделайте небольшой перерыв.','Focus session complete. Take a short break.','Сесію фокусування завершено. Зробіть коротку перерву.'));
            return;
        }
        if (focusRemaining !== lastPersistedFocusRemaining) {
            lastPersistedFocusRemaining = focusRemaining;
            persistFocusState();
        }
        updateFocusDisplay();
    };
    const restoreFocusState = () => {
        try {
            const saved = JSON.parse(localStorage.getItem(focusStateKey) || 'null');
            if (!saved || typeof saved !== 'object') return;
            const total = Number(saved.total);
            const remaining = Number(saved.remaining);
            if (!Number.isInteger(total) || total < 60 || total > 3600 || !Number.isFinite(remaining) || remaining < 0 || remaining > total) return;
            focusTotal = total;
            focusRemaining = Math.floor(remaining);
            if (saved.running === true && Number.isFinite(saved.endsAt)) {
                focusEndsAt = Number(saved.endsAt);
                focusRemaining = Math.max(0,Math.ceil((focusEndsAt - Date.now()) / 1000));
                if (focusRemaining > 0) {
                    focusRunning = true;
                    focusInterval = setInterval(tickFocus,250);
                    lastPersistedFocusRemaining = focusRemaining;
                    persistFocusState();
                } else {
                    focusRunning = false;
                    persistFocusState();
                }
            }
        } catch (error) {}
    };
    const renderNotes = () => {
        const locale = language()==='en'?'en-US':language()==='uk'?'uk-UA':'ru-RU';
        const query = noteSearch.value.trim().toLocaleLowerCase(locale);
        const filtered = notes.filter(note => (note.title + ' ' + note.text).toLocaleLowerCase(locale).includes(query)).sort((a,b) => b.updatedAt - a.updatedAt);
        notesList.replaceChildren();
        if (!filtered.length) {
            const empty = document.createElement('div');
            empty.className = 'aeon-toolbox-empty';
            empty.textContent = notes.length
                ? (local('По запросу ничего не найдено.','No notes match your search.','За запитом нічого не знайдено.'))
                : (local('Заметок пока нет. Создайте первую заметку.','No notes yet. Create your first note.','Нотаток поки немає. Створіть першу нотатку.'));
            notesList.append(empty);
            return;
        }
        filtered.forEach(note => {
            const row = document.createElement('div');
            row.className = 'aeon-toolbox-note-item';
            row.setAttribute('aria-current',String(note.id === activeNote));
            const open = document.createElement('button');
            open.type = 'button';
            open.className = 'aeon-toolbox-note-copy';
            const title = document.createElement('strong');
            title.textContent = note.title || (local('Без названия','Untitled','Без назви'));
            const preview = document.createElement('small');
            preview.textContent = note.text.slice(0,110).replace(/\s+/g,' ');
            open.append(title,preview);
            open.addEventListener('click',() => loadNote(note.id));
            const remove = document.createElement('button');
            remove.type = 'button';
            remove.className = 'aeon-toolbox-note-delete';
            remove.textContent = '×';
            remove.setAttribute('aria-label',(local('Удалить ','Delete ','Видалити ')) + (note.title || (local('заметку','note','нотатки'))));
            remove.addEventListener('click',() => deleteNote(note.id));
            row.append(open,remove);
            notesList.append(row);
        });
    };
    const loadNote = id => {
        const note = notes.find(item => item.id === id);
        if (!note) return;
        if (noteText.value.trim() && activeNote !== id) saveNote(true);
        activeNote = id;
        noteTitle.value = note.title;
        noteText.value = note.text;
        renderNotes();
    };
    const resetNote = (preserve = true) => {
        if (preserve && noteText.value.trim()) saveNote(true);
        activeNote = null;
        noteTitle.value = '';
        noteText.value = '';
        renderNotes();
        noteTitle.focus();
    };
    const saveNote = (silent = false) => {
        const previousNotes = notes.map(note => ({...note}));
        const previousActiveNote = activeNote;
        const text = noteText.value.trim();
        if (!text) {
            notify(local('Введите содержание заметки','Enter note content','Введіть текст нотатки'));
            return;
        }
        const now = Date.now();
        const title = noteTitle.value.trim() || (local('Заметка ','Note ','Нотатка ')) + new Date(now).toLocaleDateString(language()==='en'?'en-US':language()==='uk'?'uk-UA':'ru-RU');
        if (activeNote) {
            const existing = notes.find(item => item.id === activeNote);
            if (existing) Object.assign(existing, {title, text, updatedAt:now});
        } else {
            activeNote = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : String(now) + Math.random().toString(36).slice(2,8);
            notes.unshift({id:activeNote,title,text,updatedAt:now});
        }
        if (writeNotes()) {
            noteTitle.value = title;
            renderNotes();
            if (!silent) notify(local('Заметка сохранена на этом устройстве','Note saved on this device','Нотатку збережено на цьому пристрої'));
        } else {
            notes = previousNotes;
            activeNote = previousActiveNote;
        }
    };
    const scheduleNoteSave = () => {
        if (noteAutoSaveTimer) clearTimeout(noteAutoSaveTimer);
        noteAutoSaveTimer = setTimeout(() => {
            noteAutoSaveTimer = null;
            if (noteText.value.trim()) saveNote(true);
        },650);
    };
    noteTitle.addEventListener('input',scheduleNoteSave);
    noteText.addEventListener('input',scheduleNoteSave);
    window.addEventListener('pagehide',() => {
        if (noteAutoSaveTimer) clearTimeout(noteAutoSaveTimer);
        if (noteText.value.trim()) saveNote(true);
        persistFocusState();
    });
    document.addEventListener('visibilitychange',() => {
        if (document.hidden) persistFocusState();
    });
    const deleteNote = id => {
        const note = notes.find(item => item.id === id);
        const fallbackTitle = local('Без названия','Untitled','Без назви');
        const confirmation = local('Удалить заметку «' + (note.title || fallbackTitle) + '»?','Delete note “' + (note.title || fallbackTitle) + '”?','Видалити нотатку «' + (note.title || fallbackTitle) + '»?');
        if (!note || !window.confirm(confirmation)) return;
        const previousNotes = notes;
        notes = notes.filter(item => item.id !== id);
        if (!writeNotes()) {
            notes = previousNotes;
            return;
        }
        if (activeNote === id) resetNote(false);
        renderNotes();
        notify(local('Заметка удалена','Note deleted','Нотатку видалено'));
    };
    const exportNotes = () => {
        const payload = JSON.stringify({app:'AEON_CORE_NOTES',version:1,exportedAt:new Date().toISOString(),notes}, null, 2);
        const blob = new Blob([payload], {type:'application/json;charset=utf-8'});
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'AEON_CORE_NOTES_' + new Date().toISOString().slice(0,10) + '.json';
        document.body.append(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    };
    const importNotes = async file => {
        if (!file) return;
        try {
            if (file.size > 2 * 1024 * 1024) throw new Error(local('Файл слишком большой','The file is too large','Файл завеликий'));
            const data = JSON.parse(await file.text());
            const incoming = Array.isArray(data) ? data : data && Array.isArray(data.notes) ? data.notes : null;
            if (!incoming) throw new Error(local('Неверный формат файла','Invalid file format','Неправильний формат файлу'));
            const seen = new Set(notes.map(note => note.id));
            const valid = incoming.filter(note => note && typeof note.title === 'string' && typeof note.text === 'string').slice(0, 300).map(note => ({
                id: typeof note.id === 'string' && !seen.has(note.id) ? note.id : 'import-' + Date.now() + '-' + Math.random().toString(36).slice(2,8),
                title:note.title.slice(0,160),
                text:note.text.slice(0,100000),
                updatedAt:Number.isFinite(note.updatedAt) ? note.updatedAt : Date.now()
            }));
            notes = [...valid, ...notes].slice(0,300);
            if (writeNotes()) {
                renderNotes();
                notify((local('Импортировано заметок: ','Notes imported: ','Імпортовано нотаток: ')) + valid.length);
            }
        } catch (error) {
            notify((local('Не удалось импортировать файл: ','Could not import file: ','Не вдалося імпортувати файл: ')) + error.message);
        }
    };
    button.addEventListener('click',() => {
        restorePanel();
        dialog.showModal();
        button.setAttribute('aria-expanded','true');
        updateNetwork();
        renderNotes();
    });
    $('#aeon-toolbox-close').addEventListener('click',() => dialog.close());
    dialog.addEventListener('close',() => {
        button.setAttribute('aria-expanded','false');
        button.focus();
    });
    dialog.addEventListener('click',event => {
        const tab = event.target.closest('[data-tool-tab]');
        if (tab && dialog.contains(tab)) setPanel(tab.dataset.toolTab);
    });
    dialog.addEventListener('keydown',event => {
        const current = event.target.closest('[data-tool-tab]');
        if (!current) return;
        const tabs = Array.from(dialog.querySelectorAll('[data-tool-tab]')).filter(tab => !tab.disabled && !tab.hidden);
        const index = tabs.indexOf(current);
        if (index < 0) return;
        let nextIndex = index;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = (index + 1) % tabs.length;
        else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') nextIndex = 0;
        else if (event.key === 'End') nextIndex = tabs.length - 1;
        else return;
        event.preventDefault();
        const next = tabs[nextIndex];
        next.click();
        next.focus();
    });
    dialog.addEventListener('click', event => {
        if (event.target === dialog) {
            const rect = dialog.getBoundingClientRect();
            if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
        }
    });
    restorePanel();
    dialog.querySelectorAll('[data-tool-generate]').forEach(control => control.addEventListener('click', () => {
        const value = cleanTopic();
        const mode = control.dataset.toolGenerate;
        result.value = localizeOutput(mode === 'plan' ? makePlan(value, format.value) : mode === 'theses' ? makeTheses(value) : makeQuestions(value));
        saveGeneratorState();
    }));
    $('#aeon-toolbox-random').addEventListener('click', () => {
        const topics = randomTopics[language()];
        topic.value = topics[Math.floor(Math.random() * topics.length)];
        result.value = localizeOutput(makePlan(cleanTopic(), format.value));
        saveGeneratorState();
    });
    $('#aeon-toolbox-save-output').addEventListener('click', () => {
        if (!result.value.trim()) {
            notify(local('Сначала создайте результат','Create a result first','Спочатку створіть результат'));
            return;
        }
        setPanel('notes');
        noteTitle.value = (local('Материал: ','Material: ','Матеріал: ')) + cleanTopic();
        noteText.value = result.value;
        activeNote = null;
        renderNotes();
    });
    try {
        editor.value = localStorage.getItem(draftKey) || '';
    } catch (error) {}
    editor.addEventListener('input', () => {
        updateStats();
        saveDraft();
    });
    $('#aeon-toolbox-replace-all').addEventListener('click', () => {
        const find = $('#aeon-toolbox-find').value;
        if (!find) {
            notify(local('Введите текст для поиска','Enter text to find','Введіть текст для пошуку'));
            return;
        }
        const before = editor.value;
        const matches = before.split(find).length - 1;
        if (!matches) {
            notify(local('Совпадений не найдено','No matches found','Збігів не знайдено'));
            return;
        }
        editor.value = before.replaceAll(find,$('#aeon-toolbox-replace').value);
        updateStats();
        saveDraft();
        notify((local('Замен выполнено: ','Replacements made: ','Виконано замін: ')) + matches);
    });
    $('#aeon-toolbox-frequency').addEventListener('click', () => {
        const stopWords=english()
            ? 'the and for are but not you all any can had her was one our out day get has him his how its may new now old see that this with use your from have were they will each make like time just into over such take than them then some more very what when where who why also only other about after before'
            : ukrainian()
                ? 'і й та а але або чи не ні це цей ця ці того також щоб якщо коли як або для над під між після перед через може можуть є був була було були бути буде будуть вона вони воно його її їх ми ви що де вже ще лише тільки дуже більш менш який яка які себе усі всі від до з із у на при без про за якого яким'
                : 'это как что для при или если уже еще ещё такой такая такие быть было были будет можно нужно всех всем себя этот эта эти того также когда где почему который которая которые между после перед через может могут является являются есть нет она они оно его её их мы вы они очень только';
        const stop = new Set(stopWords.split(' '));
        const counts = new Map();
        const tokens = editor.value.toLocaleLowerCase().match(/[\p{L}\p{N}]{3,}/gu) || [];
        tokens.forEach(word => { if (!stop.has(word)) counts.set(word,(counts.get(word) || 0) + 1); });
        const top = [...counts.entries()].sort((a,b) => b[1] - a[1]).slice(0,10);
        const result = $('#aeon-toolbox-frequency-result');
        result.replaceChildren();
        if (!top.length) {
            result.textContent = local('Значимые слова не найдены.','No meaningful words found.','Значущих слів не знайдено.');
            return;
        }
        top.forEach(([word,count]) => {
            const chip = document.createElement('span');
            chip.className = 'aeon-toolbox-stat';
            chip.textContent = word + ' · ' + count;
            result.append(chip);
        });
    });
    const chooseFocus = minutes => {
        if (focusInterval) clearInterval(focusInterval);
        focusInterval = null;
        focusRunning = false;
        focusTotal = Math.max(1,minutes) * 60;
        focusRemaining = focusTotal;
        persistFocusState();
        updateFocusDisplay();
    };
    dialog.querySelectorAll('[data-focus-minutes]').forEach(control => control.addEventListener('click', () => chooseFocus(Number(control.dataset.focusMinutes))));
    $('#aeon-toolbox-focus-start').addEventListener('click', () => {
        if (focusRunning) {
            pauseFocus();
            return;
        }
        if (focusRemaining <= 0) focusRemaining = focusTotal;
        focusRunning = true;
        focusEndsAt = Date.now() + focusRemaining * 1000;
        lastPersistedFocusRemaining = focusRemaining;
        persistFocusState();
        focusInterval = setInterval(tickFocus,250);
        updateFocusDisplay();
    });
    $('#aeon-toolbox-focus-reset').addEventListener('click', () => chooseFocus(focusTotal / 60));
    restoreFocusState();
    window.addEventListener('aeon:languagechange', () => {
        updateStats();
        updateNetwork();
        renderNotes();
        updateFocusDisplay();
    });

    dialog.querySelectorAll('[data-tool-edit]').forEach(control => control.addEventListener('click', () => {
        const mode = control.dataset.toolEdit;
        if (mode === 'trim') editor.value = editor.value.replace(/[ \t]+/g, ' ').replace(/[ \t]*\n[ \t]*/g, '\n').trim();
        if (mode === 'paragraphs') editor.value = editor.value.replace(/\r\n?/g, '\n').replace(/[ \t]+/g, ' ').replace(/\n[ \t]*\n(?:[ \t]*\n)+/g, '\n\n').trim();
        const locale = language()==='en'?'en-US':language()==='uk'?'uk-UA':'ru-RU';
        if (mode === 'upper') editor.value = editor.value.toLocaleUpperCase(locale);
        if (mode === 'lower') editor.value = editor.value.toLocaleLowerCase(locale);
        if (mode === 'sentence') editor.value = editor.value.toLocaleLowerCase(locale).replace(/(^\s*[\p{L}]|[.!?]\s+[\p{L}])/gu,value => value.toLocaleUpperCase(locale));
        if (mode === 'clear') editor.value = '';
        updateStats();
        saveDraft();
    }));
    dialog.querySelectorAll('[data-tool-copy]').forEach(control => control.addEventListener('click', () => copyText(control.dataset.toolCopy === 'result' ? result.value : editor.value)));
    dialog.querySelectorAll('[data-tool-download]').forEach(control => control.addEventListener('click', () => downloadText(control.dataset.toolDownload === 'result' ? result.value : editor.value, control.dataset.toolDownload === 'result' ? 'AEON_CORE_RESULT.txt' : 'AEON_CORE_TEXT.txt')));
    $('#aeon-toolbox-new-note').addEventListener('click', resetNote);
    $('#aeon-toolbox-save-note').addEventListener('click', saveNote);
    $('#aeon-toolbox-delete-note').addEventListener('click', () => activeNote && deleteNote(activeNote));
    $('#aeon-toolbox-copy-note').addEventListener('click', () => copyText(noteTitle.value + '\n\n' + noteText.value));
    $('#aeon-toolbox-export-notes').addEventListener('click', exportNotes);
    $('#aeon-toolbox-import-notes').addEventListener('click', () => $('#aeon-toolbox-import-file').click());
    $('#aeon-toolbox-import-file').addEventListener('change', event => {
        importNotes(event.target.files && event.target.files[0]);
        event.target.value = '';
    });
    noteSearch.addEventListener('input', renderNotes);
    window.addEventListener('online', updateNetwork);
    window.addEventListener('offline', updateNetwork);
    renderNotes();
    updateStats();
    updateNetwork();
    updateFocusDisplay();
    const syncToolboxLanguage = () => {
        button.textContent = local('ИНСТРУМЕНТЫ','TOOLS','ІНСТРУМЕНТИ');
        const shortcutsDialog = $('#aeon-shortcuts-dialog');
        const list = shortcutsDialog && shortcutsDialog.querySelector('ul');
        if (!list || $('#aeon-toolbox-shortcut')) return;
        const item = document.createElement('li');
        item.id = 'aeon-toolbox-shortcut';
        const label = document.createElement('span');
        const key = document.createElement('kbd');
        item.append(label,key);
        list.append(item);
        const updateShortcut = () => {
            label.textContent = local('Открыть дополнительные инструменты','Open additional tools','Відкрити додаткові інструменти');
            key.textContent = local('Кнопка ИНСТРУМЕНТЫ','TOOLS button','Кнопка ІНСТРУМЕНТИ');
        };
        updateShortcut();
        window.addEventListener('aeon:languagechange',updateShortcut);
    };
    syncToolboxLanguage();
    window.addEventListener('aeon:languagechange',() => {
        button.textContent = local('ИНСТРУМЕНТЫ','TOOLS','ІНСТРУМЕНТИ');
    });
})();
