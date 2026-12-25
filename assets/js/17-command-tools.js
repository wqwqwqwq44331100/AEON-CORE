
(() => {
    const $ = selector => document.querySelector(selector);
    const overlay = $('#aeon-command-overlay');
    const search = $('#aeon-command-search');
    const list = $('#aeon-command-list');
    const trigger = $('#aeon-command-trigger');
    const importInput = $('#aeon-profile-import-file');
    if (!overlay || !search || !list || !trigger || typeof window.AEON_PROFILE_SANITIZE !== 'function') return;
    const commands = [
        {group:'НАВИГАЦИЯ',icon:'⌂',title:'Открыть ядро',detail:'Главный генератор, текст и визуальная композиция',keys:'1',run:()=>window.aeonOpenTab?.('core-render')},
        {group:'НАВИГАЦИЯ',icon:'✦',title:'Открыть студию',detail:'Универсальная генерация материалов',keys:'2',run:()=>window.aeonOpenTab?.('studio')},
        {group:'НАВИГАЦИЯ',icon:'▤',title:'Открыть архив',detail:'Сохранённые материалы и поиск',keys:'3',run:()=>window.aeonOpenTab?.('archive')},
        {group:'НАВИГАЦИЯ',icon:'⛨',title:'Открыть безопасность',detail:'Политики, сейф и состояние браузера',keys:'4',run:()=>window.aeonOpenTab?.('security-center')},
        {group:'ЯДРО',icon:'⟁',title:'Создать новый смысл',detail:'Сгенерировать следующий блок',keys:'→',run:()=>window.generateNew?.()},
        {group:'ЯДРО',icon:'◉',title:'Включить или остановить авто-синтез',detail:'Переключить автоматическую генерацию',run:()=>window.toggleAuto?.()},
        {group:'ЗВУК И ВИД',icon:'♫',title:'Переключить музыку',detail:'Включить или приостановить генеративный звук',run:()=>window.toggleAudio?.()},
        {group:'ЗВУК И ВИД',icon:'◌',title:'Переключить Дзен-режим',detail:'Убрать лишние элементы для сосредоточения',run:()=>window.toggleZen?.()},
        {group:'БЕЗОПАСНОСТЬ',icon:'▣',title:'Открыть сейф',detail:'Управление мастер-паролем и зашифрованным архивом',run:()=>window.openModal?.('vault')},
        {group:'ПРОФИЛЬ',icon:'↓',title:'Экспортировать настройки',detail:'Сохранить безопасную копию предпочтений в JSON',run:()=>exportProfile()},
        {group:'ПРОФИЛЬ',icon:'↑',title:'Импортировать настройки',detail:'Восстановить профиль из ранее созданного JSON',run:()=>importInput.click()},
        {group:'ЧТЕНИЕ',icon:'Aa',title:'Открыть режим чтения',detail:'Крупный шрифт, интервал и чистое отображение материала',run:()=>$('#aeon-reader-open')?.click()}
    ];
    let filtered = commands.slice();
    let selected = 0;
    let returnFocus = null;
    let closeTimer = null;
    const normalize = value => String(value || '').toLocaleLowerCase(window.AEON_LANG === 'en' ? 'en-US' : window.AEON_LANG === 'uk' ? 'uk-UA' : 'ru-RU').normalize('NFKC');
    const translate = value => typeof window.AEON_TRANSLATE === 'function' ? window.AEON_TRANSLATE(value) : value;
    const runCommand = command => {
        closePalette();
        try { command.run(); } catch (error) { if (typeof showToast === 'function') showToast(window.AEON_TRANSLATE?.('Команда не выполнена')||'Команда не виконана'); }
    };
    const render = () => {
        const query = normalize(search.value).trim();
        filtered = commands.filter(item => !query || normalize(`${item.group} ${item.title} ${item.detail} ${translate(item.group)} ${translate(item.title)} ${translate(item.detail)}`).includes(query));
        selected = Math.min(selected,Math.max(0,filtered.length - 1));
        list.replaceChildren();
        if (!filtered.length) {
            const empty = document.createElement('div');
            empty.className = 'aeon-command-empty';
            empty.textContent = translate('Команды не найдены. Попробуйте другое название.');
            list.append(empty);
            return;
        }
        let lastGroup = '';
        filtered.forEach((item,index) => {
            if (item.group !== lastGroup) {
                const group = document.createElement('div');
                group.className = 'aeon-command-group';
                group.textContent = translate(item.group);
                list.append(group);
                lastGroup = item.group;
            }
            const button = document.createElement('button');
            button.type = 'button';
            button.className = `aeon-command-item${index === selected ? ' is-selected' : ''}`;
            button.setAttribute('role','option');
            button.setAttribute('aria-selected',String(index === selected));
            const icon = document.createElement('span');
            icon.className = 'aeon-command-icon';
            icon.textContent = item.icon;
            const copy = document.createElement('span');
            copy.className = 'aeon-command-copy';
            const title = document.createElement('strong');
            title.textContent = translate(item.title);
            const detail = document.createElement('small');
            detail.textContent = translate(item.detail);
            copy.append(title,detail);
            const key = document.createElement('span');
            key.className = 'aeon-command-key';
            key.textContent = item.keys || '↵';
            button.append(icon,copy,key);
            button.addEventListener('mouseenter',() => { selected=index; syncSelection(); });
            button.addEventListener('click',() => runCommand(item));
            list.append(button);
        });
    };
    const syncSelection = () => {
        [...list.querySelectorAll('.aeon-command-item')].forEach((button,index) => {
            button.classList.toggle('is-selected',index===selected);
            button.setAttribute('aria-selected',String(index===selected));
        });
        list.querySelectorAll('.aeon-command-item')[selected]?.scrollIntoView({block:'nearest'});
    };
    const openPalette = () => {
        if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }
        returnFocus = document.activeElement;
        overlay.hidden = false;
        requestAnimationFrame(() => overlay.classList.add('is-open'));
        document.body.classList.add('aeon-command-open');
        search.value = '';
        selected = 0;
        render();
        setTimeout(() => search.focus(),30);
    };
    function closePalette() {
        if (overlay.hidden || closeTimer) return;
        overlay.classList.remove('is-open');
        document.body.classList.remove('aeon-command-open');
        closeTimer = setTimeout(() => { overlay.hidden = true; closeTimer = null; returnFocus?.focus?.(); },180);
    }
    const safeParse = (key,fallback) => {
        try {
            const value = JSON.parse(localStorage.getItem(key) || 'null');
            return value && typeof value === 'object' && !Array.isArray(value) ? value : fallback;
        } catch (error) { return fallback; }
    };
    const exportProfile = () => {
        let raw;
        try {
            raw = {
                app:'AEON_CORE_PROFILE',version:1,exportedAt:new Date().toISOString(),
                settings:{
                    preferences:safeParse('aeonCorePreferences_v1',{}),
                    reader:safeParse('aeon_reader_preferences',{}),
                    readerTools:safeParse('aeonCoreReaderTools_v1',{}),
                    activeTab:localStorage.getItem('aeonCoreActiveWorkspaceTab_v1') || 'core-render'
                }
            };
        } catch (error) { if (typeof showToast==='function') showToast('Локальное хранилище недоступно'); return; }
        const safe = window.AEON_PROFILE_SANITIZE(raw);
        if (!safe) return;
        const payload = JSON.stringify({...safe,exportedAt:new Date().toISOString()},null,2);
        const blob = new Blob([payload],{type:'application/json;charset=utf-8'});
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement('a');
        anchor.href = url;
        anchor.download = `AEON_CORE_PROFILE_${new Date().toISOString().slice(0,10)}.json`;
        document.body.append(anchor);
        anchor.click();
        anchor.remove();
        setTimeout(()=>URL.revokeObjectURL(url),1200);
        if (typeof showToast==='function') showToast('Безопасная копия настроек сохранена');
    };
    const readFile = file => new Promise((resolve,reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(new Error('Не удалось прочитать файл'));
        reader.readAsText(file,'utf-8');
    });
    importInput.addEventListener('change',async () => {
        const file = importInput.files?.[0];
        importInput.value = '';
        if (!file) return;
        if (file.size > 65536) { if (typeof showToast==='function') showToast('Файл профиля превышает 64 КБ'); return; }
        try {
            const parsed = JSON.parse(await readFile(file));
            const safe = window.AEON_PROFILE_SANITIZE(parsed);
            if (!safe) { if (typeof showToast==='function') showToast('Файл не является профилем AEON CORE'); return; }
            const currentPreferences = safeParse('aeonCorePreferences_v1',{});
            const nextPreferences = {...currentPreferences,...safe.settings.preferences,studio:{...(currentPreferences.studio || {}),...(safe.settings.preferences.studio || {})}};
            const currentReader = safeParse('aeon_reader_preferences',{});
            const nextReader = {...currentReader,...safe.settings.reader};
            const currentReaderTools = safeParse('aeonCoreReaderTools_v1',{});
            const nextReaderTools = {...currentReaderTools,...safe.settings.readerTools};
            localStorage.setItem('aeonCorePreferences_v1',JSON.stringify(nextPreferences));
            if (Object.keys(nextReader).length) localStorage.setItem('aeon_reader_preferences',JSON.stringify(nextReader));
            if (Object.keys(nextReaderTools).length) localStorage.setItem('aeonCoreReaderTools_v1',JSON.stringify(nextReaderTools));
            localStorage.setItem('aeonCoreActiveWorkspaceTab_v1',safe.settings.activeTab);
            if (Number.isInteger(nextPreferences.musicVolume)) localStorage.setItem('aeonCoreMusicVolume',String(nextPreferences.musicVolume));
            if (typeof nextPreferences.musicEnabled==='boolean') localStorage.setItem('aeonCoreMusicEnabled',String(nextPreferences.musicEnabled));
            if (typeof showToast==='function') showToast('Профиль восстановлен. Перезагрузка страницы…');
            setTimeout(()=>window.location.reload(),850);
        } catch (error) {
            if (typeof showToast==='function') showToast('Не удалось импортировать профиль. Данные не изменены.');
        }
    });
    trigger.addEventListener('click',openPalette);
    search.addEventListener('input',() => { selected=0; render(); });
    overlay.addEventListener('keydown',event => {
        if (event.key==='ArrowDown') { event.preventDefault(); selected=Math.min(filtered.length-1,selected+1); syncSelection(); list.querySelectorAll('.aeon-command-item')[selected]?.focus(); }
        if (event.key==='ArrowUp') { event.preventDefault(); selected=Math.max(0,selected-1); syncSelection(); list.querySelectorAll('.aeon-command-item')[selected]?.focus(); }
        if (event.key==='Enter') { event.preventDefault(); if (filtered[selected]) runCommand(filtered[selected]); }
        if (event.key==='Escape') { event.preventDefault(); event.stopPropagation(); closePalette(); }
        if (event.key==='Tab') {
            const focusables = [search,...list.querySelectorAll('button.aeon-command-item')];
            const currentIndex = focusables.indexOf(document.activeElement);
            if (event.shiftKey && currentIndex === 0) {
                event.preventDefault();
                focusables[focusables.length - 1]?.focus();
            } else if (!event.shiftKey && (currentIndex === focusables.length - 1 || currentIndex < 0)) {
                event.preventDefault();
                focusables[0]?.focus();
            }
        }
    });
    overlay.addEventListener('click',event => { if (event.target===overlay) closePalette(); });
    document.addEventListener('keydown',event => {
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase()==='k' && !event.altKey) {
            event.preventDefault();
            if (overlay.hidden) openPalette(); else closePalette();
        }
        if (event.key==='Escape' && !overlay.hidden && overlay.classList.contains('is-open')) closePalette();
    });
    const isMac = /Mac|iPhone|iPad/.test(navigator.platform || '');
    const hint = trigger.querySelector('kbd');
    if (hint) hint.textContent = isMac ? '⌘ K' : 'Ctrl K';
    document.addEventListener('click',event => {
        const close = event.target.closest('[data-aeon-command="open"]');
        if (close) { event.preventDefault(); openPalette(); }
    });
})();
