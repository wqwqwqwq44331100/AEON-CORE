
(() => {
    const PREF_KEY = 'aeonCoreReaderTools_v1';
    const NOTE_PREFIX = 'aeonCoreNote_v1_';
    const core = document.getElementById('core-render');
    if (!core) return;
    const language=()=>window.AEON_LANG||document.documentElement.lang||'ru';
    const t=(ru,en,uk)=>language()==='en'?en:language()==='uk'?uk:ru;
    const readPrefs = () => {
        try {
            const value = JSON.parse(localStorage.getItem(PREF_KEY) || '{}');
            return value && typeof value === 'object' ? value : {};
        } catch (error) {
            return {};
        }
    };
    const prefs = readPrefs();
    let fontDelta = Number.isFinite(Number(prefs.fontDelta)) ? Math.max(-4,Math.min(12,Number(prefs.fontDelta))) : 0;
    let focusEnabled = prefs.focusEnabled === true;
    let speechActive = false;
    let currentUtterance = null;
    const persistPrefs = () => {
        try {
            localStorage.setItem(PREF_KEY,JSON.stringify({fontDelta,focusEnabled,updatedAt:new Date().toISOString()}));
        } catch (error) {}
    };
    const getCurrentId = () => String(currentBlock?.id || location.hash.replace(/^#/,'') || 'default').replace(/[^a-zA-Z0-9_-]/g,'').slice(0,32) || 'default';
    const noteKey = () => NOTE_PREFIX + getCurrentId();
    const setSpeechButton = active => {
        const button = document.getElementById('aeon-speech-toggle');
        if (!button) return;
        button.innerHTML = active ? '■ <span>'+t('ОСТАНОВИТЬ','STOP','ЗУПИНИТИ')+'</span>' : '◖)) <span>'+t('СЛУШАТЬ','LISTEN','СЛУХАТИ')+'</span>';
        button.setAttribute('aria-pressed',String(active));
    };
    const stopSpeech = () => {
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        speechActive = false;
        currentUtterance = null;
        setSpeechButton(false);
    };
    const applyTypography = () => {
        const selectors = [
            '.quote-content',
            '.quote-author',
            '.quote-explanation p',
            '.quote-explanation .axiom-block',
            '.quote-explanation .manifest-block',
            '.philosophy-context p',
            '.philosophy-context li',
            '.visual-caption'
        ];
        core.querySelectorAll(selectors.join(',')).forEach(element => {
            if (!element.dataset.aeonBaseFont) {
                const base = parseFloat(getComputedStyle(element).fontSize);
                if (Number.isFinite(base)) element.dataset.aeonBaseFont = String(base);
            }
            const base = Number(element.dataset.aeonBaseFont);
            if (!Number.isFinite(base)) return;
            const ratio = element.matches('.quote-content') ? 1 : element.matches('.quote-author') ? .62 : .42;
            const size = Math.max(10,Math.min(52,base + fontDelta * ratio));
            element.style.fontSize = `${size.toFixed(2)}px`;
        });
    };
    const syncFocusButton = () => {
        const button = document.getElementById('aeon-focus-toggle');
        if (!button) return;
        button.setAttribute('aria-pressed',String(core.classList.contains('aeon-reading-focus')));
        button.innerHTML = core.classList.contains('aeon-reading-focus') ? '◎ <span>'+t('ОБЫЧНЫЙ ВИД','NORMAL VIEW','ЗВИЧАЙНИЙ ВИГЛЯД')+'</span>' : '◎ <span>'+t('ФОКУС','FOCUS','ФОКУС')+'</span>';
    };
    const restoreNote = () => {
        const field = document.getElementById('aeon-core-note');
        const status = document.getElementById('aeon-note-status');
        if (!field) return;
        try {
            field.value = localStorage.getItem(noteKey()) || '';
            if (status) status.textContent = field.value ? t("Заметка восстановлена из локального хранилища.","Note restored from local storage.","Нотатку відновлено з локального сховища.") : t("Заметка привязана к ID текущего блока.","Note is linked to the current block ID.","Нотатку прив’язано до ID поточного блока.");
        } catch (error) {
            field.value = '';
            if (status) status.textContent = t("Локальное хранилище недоступно.","Local storage is unavailable.","Локальне сховище недоступне.");
        }
        if (field.dataset.aeonNoteBound === 'true') return;
        field.dataset.aeonNoteBound = 'true';
        field.addEventListener('input',() => {
            const currentStatus = document.getElementById('aeon-note-status');
            try {
                localStorage.setItem(noteKey(),field.value.slice(0,2000));
                if (currentStatus) currentStatus.textContent = t("Заметка сохранена локально.","Note saved locally.","Нотатку збережено локально.");
            } catch (error) {
                if (currentStatus) currentStatus.textContent = t("Не удалось сохранить заметку: хранилище недоступно.","Could not save the note: storage is unavailable.","Не вдалося зберегти нотатку: сховище недоступне.");
            }
        });
    };
    const bindTools = () => {
        const panel = document.getElementById('aeon-reader-tools');
        const toggle = core.querySelector('.aeon-reader-tools-toggle');
        if (panel && toggle) {
            toggle.setAttribute('aria-expanded',String(!panel.hidden));
            toggle.classList.toggle('is-active',!panel.hidden);
        }
        syncFocusButton();
        restoreNote();
        applyTypography();
    };
    core.classList.toggle('aeon-reading-focus',focusEnabled);
    window.toggleReaderTools = (force) => {
        const panel = document.getElementById('aeon-reader-tools');
        const toggle = core.querySelector('.aeon-reader-tools-toggle');
        if (!panel || !toggle) return;
        const opening = typeof force === 'boolean' ? force : panel.hidden;
        panel.hidden = !opening;
        toggle.setAttribute('aria-expanded',String(opening));
        toggle.classList.toggle('is-active',opening);
        if (opening) restoreNote();
    };
    window.adjustCoreText = delta => {
        fontDelta = Math.max(-4,Math.min(12,fontDelta + Number(delta || 0)));
        applyTypography();
        persistPrefs();
        const amount = fontDelta === 0 ? t("исходный","original","початковий") : fontDelta > 0 ? `+${fontDelta}` : String(fontDelta);
        if (typeof showToast === 'function') showToast(t("Размер текста: ","Text size: ","Розмір тексту: ")+amount);
    };
    window.resetCoreText = () => {
        fontDelta = 0;
        core.querySelectorAll('[data-aeon-base-font]').forEach(element => {
            element.style.removeProperty('font-size');
            delete element.dataset.aeonBaseFont;
        });
        applyTypography();
        persistPrefs();
        if (typeof showToast === 'function') showToast(t("Размер текста восстановлен","Text size reset","Розмір тексту відновлено"));
    };
    window.toggleCoreFocus = () => {
        focusEnabled = !core.classList.contains('aeon-reading-focus');
        core.classList.toggle('aeon-reading-focus',focusEnabled);
        syncFocusButton();
        persistPrefs();
        if (typeof showToast === 'function') showToast(focusEnabled ? t("Режим сосредоточенного чтения включён","Focused reading mode enabled","Режим зосередженого читання увімкнено") : t("Обычный вид восстановлен","Normal view restored","Звичайний вигляд відновлено"));
    };
    window.toggleCoreSpeech = () => {
        if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
            if (typeof showToast === 'function') showToast(t("Озвучивание не поддерживается этим браузером","Speech is not supported by this browser","Озвучення не підтримується цим браузером"));
            return;
        }
        if (speechActive || window.speechSynthesis.speaking) {
            stopSpeech();
            if (typeof showToast === 'function') showToast(t("Озвучивание остановлено","Speech stopped","Озвучення зупинено"));
            return;
        }
        if (!currentBlock) {
            if (typeof showToast === 'function') showToast(t("Сначала создайте смысловой блок","Create a Core block first","Спочатку створіть смисловий блок"));
            return;
        }
        const q = currentBlock;
        const text = [q.text,q.author,q.explanation,q.dialectic,q.phenomenology,q.corollary,q.axiom,q.manifest].filter(Boolean).join('. ');
        currentUtterance = new SpeechSynthesisUtterance(text);
        currentUtterance.lang = window.AEON_LANG === 'en' ? 'en-US' : window.AEON_LANG === 'uk' ? 'uk-UA' : 'ru-RU';
        currentUtterance.rate = .96;
        currentUtterance.pitch = 1;
        currentUtterance.onend = () => { speechActive = false; currentUtterance = null; setSpeechButton(false); };
        currentUtterance.onerror = () => { speechActive = false; currentUtterance = null; setSpeechButton(false); };
        speechActive = true;
        setSpeechButton(true);
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(currentUtterance);
    };
    window.copyCoreNote = () => {
        const field = document.getElementById('aeon-core-note');
        if (!field || !field.value.trim()) {
            if (typeof showToast === 'function') showToast(t("Сначала добавьте заметку","Add a note first","Спочатку додайте нотатку"));
            return;
        }
        return copyText(field.value.trim(), t("Заметка скопирована","Note copied","Нотатку скопійовано"));
    };
    window.clearCoreNote = () => {
        const field = document.getElementById('aeon-core-note');
        const status = document.getElementById('aeon-note-status');
        if (!field) return;
        field.value = '';
        try { localStorage.removeItem(noteKey()); } catch (error) {}
        if (status) status.textContent = t("Заметка удалена из локального хранилища.","Note removed from local storage.","Нотатку видалено з локального сховища.");
        if (typeof showToast === 'function') showToast(t("Заметка очищена","Note cleared","Нотатку очищено"));
    };
    const refreshReaderLanguage=()=>{
        setSpeechButton(speechActive);
        syncFocusButton();
        if(document.getElementById('aeon-core-note'))restoreNote();
    };
    window.addEventListener('aeon:languagechange',refreshReaderLanguage);
    window.addEventListener('hashchange',stopSpeech);
    window.addEventListener('pagehide',stopSpeech);
    document.addEventListener('visibilitychange',() => { if (document.hidden) stopSpeech(); });
    bindTools();
    if ('MutationObserver' in window) {
        const observer = new MutationObserver(records => {
            if (records.some(record => record.type === 'childList')) requestAnimationFrame(bindTools);
        });
        observer.observe(core,{childList:true,subtree:true});
    }
    setTimeout(bindTools,0);
})();
