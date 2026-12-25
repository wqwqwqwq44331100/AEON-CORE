
(() => {
    const language=()=>document.documentElement.lang==='en'?'en':document.documentElement.lang==='uk'?'uk':'ru';
    const t=(ru,en,uk)=>language()==='en'?en:language()==='uk'?uk:ru;
    const CONSENT_KEY = 'aeonCoreCopyrightConsent_v1';
    const CONSENT_VERSION = 'aeon-core-rights-2026-12';
    const SETTINGS_KEY = 'aeonCorePreferences_v1';
    const STUDIO_KEYS = ['studio-topic','studio-tone','studio-length','studio-art-style','studio-detail','studio-category','studio-audience','studio-purpose','studio-format'];
    const defaults = {musicEnabled:true,musicVolume:58,autoEnabled:false,zenEnabled:false,studio:{}};
    const readJSON = (key, fallback) => {
        try {
            const value = JSON.parse(localStorage.getItem(key) || 'null');
            return value && typeof value === 'object' && !Array.isArray(value) ? value : fallback;
        } catch (error) {
            return fallback;
        }
    };
    let preferences = {...defaults,...readJSON(SETTINGS_KEY,defaults)};
    preferences.studio = preferences.studio && typeof preferences.studio === 'object' ? preferences.studio : {};
    const savePreferences = () => {
        try {
            localStorage.setItem(SETTINGS_KEY, JSON.stringify({
                version:1,
                musicEnabled:Boolean(preferences.musicEnabled),
                musicVolume:Math.max(0,Math.min(100,Number(preferences.musicVolume) || 0)),
                autoEnabled:Boolean(preferences.autoEnabled),
                zenEnabled:Boolean(preferences.zenEnabled),
                studio:preferences.studio,
                updatedAt:new Date().toISOString()
            }));
            return true;
        } catch (error) {
            setStorageStatus(false);
            return false;
        }
    };
    const status = document.createElement('span');
    status.id = 'aeon-local-profile-status';
    status.textContent = 'ЛОКАЛЬНЫЙ ПРОФИЛЬ';
    status.title = 'Настройки и архив сохраняются в хранилище текущего браузера';
    const meta = document.querySelector('.workspace-meta');
    if (meta && !document.getElementById(status.id)) {
        const divider = document.createElement('span');
        divider.className = 'workspace-meta-divider';
        meta.append(divider,status);
    }
    const setStorageStatus = available => {
        status.classList.toggle('is-warning', !available);
        status.textContent = available ? 'НАСТРОЙКИ СОХРАНЯЮТСЯ' : 'ХРАНИЛИЩЕ НЕДОСТУПНО';
        status.title = available ? 'Настройки и архив сохраняются локально в этом браузере' : 'Браузер запретил запись в локальное хранилище';
    };
    const allowedConsent = () => {
        try {
            const saved = readJSON(CONSENT_KEY,null);
            return Boolean(saved && saved.version === CONSENT_VERSION && saved.accepted === true);
        } catch (error) {
            return false;
        }
    };
    const screen = document.getElementById('init-screen');
    const acknowledgement = document.getElementById('copyright-gate-ack');
    const gate = document.querySelector('.copyright-gate');
    const startButton = document.getElementById('init-start');
    const consentExists = allowedConsent();
    if (acknowledgement && startButton) {
        acknowledgement.checked = consentExists;
        startButton.disabled = !consentExists;
        startButton.setAttribute('aria-disabled',String(!consentExists));
        if (consentExists) {
            gate?.classList.add('is-previously-accepted');
            startButton.textContent = t('ПРОДОЛЖИТЬ В AEON CORE','CONTINUE TO AEON CORE','ПРОДОВЖИТИ В AEON CORE');
        }
    }
    const refreshProfileLanguage=()=>{
        if(allowedConsent()&&startButton)startButton.textContent=t('ПРОДОЛЖИТЬ В AEON CORE','CONTINUE TO AEON CORE','ПРОДОВЖИТИ В AEON CORE');
        const available=!status.classList.contains('is-warning');
        setStorageStatus(available);
    };
    window.addEventListener('aeon:languagechange',refreshProfileLanguage);
    const originalInit = window.initSystem;
    if (typeof originalInit === 'function') {
        window.initSystem = function () {
            if (acknowledgement && !acknowledgement.checked) {
                acknowledgement.focus();
                return originalInit.apply(this,arguments);
            }
            let consentStored = true;
            try {
                localStorage.setItem(CONSENT_KEY,JSON.stringify({version:CONSENT_VERSION,accepted:true,acceptedAt:new Date().toISOString()}));
            } catch (error) {
                consentStored = false;
            }
            const result = originalInit.apply(this,arguments);
            if (!consentStored) setTimeout(() => showToast('Браузер не сохранил отметку об авторских правах. После очистки страницы потребуется подтвердить её снова.'),500);
            return result;
        };
    }
    const validValue = (element,value) => {
        if (!element) return false;
        if (element.tagName === 'SELECT') return Array.from(element.options).some(option => option.value === String(value));
        if (element.type === 'range' || element.type === 'number') return Number.isFinite(Number(value)) && Number(value) >= Number(element.min || -Infinity) && Number(value) <= Number(element.max || Infinity);
        return typeof value === 'string';
    };
    const restoreStudio = () => {
        STUDIO_KEYS.forEach(id => {
            const element = document.getElementById(id);
            const value = preferences.studio[id];
            if (!element || value === undefined || !validValue(element,value)) return;
            element.value = String(value);
            element.dispatchEvent(new Event('input',{bubbles:true}));
            element.dispatchEvent(new Event('change',{bubbles:true}));
        });
    };
    const captureStudio = () => {
        STUDIO_KEYS.forEach(id => {
            const element = document.getElementById(id);
            if (element) preferences.studio[id] = element.value;
        });
        savePreferences();
    };
    restoreStudio();
    STUDIO_KEYS.forEach(id => {
        const element = document.getElementById(id);
        if (!element || element.dataset.aeonPersistBound === 'true') return;
        element.dataset.aeonPersistBound = 'true';
        element.addEventListener('change',captureStudio);
        if (element.type === 'range') element.addEventListener('input',captureStudio);
    });
    const previousAudioToggle = window.toggleAudio;
    if (typeof previousAudioToggle === 'function') {
        window.toggleAudio = async function () {
            await previousAudioToggle.apply(this,arguments);
            preferences.musicEnabled = Boolean(actx && actx.state === 'running');
            try { localStorage.setItem('aeonCoreMusicEnabled',String(preferences.musicEnabled)); } catch (error) {}
            savePreferences();
        };
    }
    const previousAutoToggle = window.toggleAuto;
    if (typeof previousAutoToggle === 'function') {
        window.toggleAuto = function () {
            previousAutoToggle.apply(this,arguments);
            preferences.autoEnabled = Boolean(autoModeInt);
            savePreferences();
        };
    }
    const previousZenToggle = window.toggleZen;
    if (typeof previousZenToggle === 'function') {
        window.toggleZen = function () {
            previousZenToggle.apply(this,arguments);
            preferences.zenEnabled = Boolean(zen);
            savePreferences();
        };
    }
    const initWithPreferences = window.initSystem;
    if (typeof initWithPreferences === 'function') {
        window.initSystem = function () {
            const result = initWithPreferences.apply(this,arguments);
            if (screen?.dataset.initialized === 'true') {
                if (preferences.autoEnabled && !autoModeInt) window.toggleAuto();
                if (preferences.zenEnabled && !zen) window.toggleZen();
                try {
                    if (navigator.storage?.persist) navigator.storage.persist().then(granted => {
                        setStorageStatus(true);
                        try { localStorage.setItem('aeonCoreStoragePersistence',granted ? 'granted' : 'browser-managed'); } catch (error) {}
                    }).catch(() => setStorageStatus(true));
                    else setStorageStatus(true);
                } catch (error) {
                    setStorageStatus(true);
                }
            }
            return result;
        };
    }
    const volume = document.getElementById('music-volume');
    if (volume) {
        let storedVolume = Number(preferences.musicVolume);
        try {
            const legacyVolume = localStorage.getItem('aeonCoreMusicVolume');
            if (legacyVolume !== null) storedVolume = Number(legacyVolume);
        } catch (error) {}
        if (Number.isFinite(storedVolume)) {
            preferences.musicVolume = Math.max(0,Math.min(100,storedVolume));
            volume.value = String(preferences.musicVolume);
            volume.dispatchEvent(new Event('input',{bubbles:true}));
            volume.addEventListener('input',() => {
                preferences.musicVolume = Math.max(0,Math.min(100,Number(volume.value) || 0));
                savePreferences();
            });
        }
    }
    const readerPrefs = readJSON('aeon_reader_preferences',{});
    if (readerPrefs && Number.isFinite(readerPrefs.fontSize) && Number.isFinite(readerPrefs.leading)) {
        try { localStorage.setItem('aeon_reader_preferences',JSON.stringify({fontSize:Math.min(26,Math.max(15,readerPrefs.fontSize)),leading:Math.min(2.2,Math.max(1.5,readerPrefs.leading))})); } catch (error) {}
    }
    window.addEventListener('storage',event => {
        if (event.key === 'aeonCoreMusicVolume' && event.newValue !== null && typeof applyMusicVolume === 'function') applyMusicVolume(event.newValue);
        if (event.key === SETTINGS_KEY && event.newValue) {
            const incoming = readJSON(SETTINGS_KEY,defaults);
            if (incoming && typeof incoming === 'object') {
                preferences = {...preferences,...incoming,studio:{...preferences.studio,...(incoming.studio || {})}};
                restoreStudio();
            }
        }
    });
    setStorageStatus(true);
    savePreferences();
})();
