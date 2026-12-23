
(() => {
    const studioKeys = new Set(['studio-topic','studio-tone','studio-length','studio-art-style','studio-detail','studio-category','studio-audience','studio-purpose','studio-format']);
    const tabs = new Set(['core-render','studio','archive','security-center']);
    const objectLike = value => Boolean(value && typeof value === 'object' && !Array.isArray(value));
    const sanitize = raw => {
        if (!objectLike(raw) || raw.app !== 'AEON_CORE_PROFILE' || raw.version !== 1 || !objectLike(raw.settings)) return null;
        const source = raw.settings;
        const settings = {preferences:{},reader:{},readerTools:{},activeTab:tabs.has(source.activeTab) ? source.activeTab : 'core-render'};
        if (objectLike(source.preferences)) {
            const prefs = source.preferences;
            ['musicEnabled','autoEnabled','zenEnabled'].forEach(key => { if (typeof prefs[key] === 'boolean') settings.preferences[key] = prefs[key]; });
            if (Number.isInteger(prefs.musicVolume) && prefs.musicVolume >= 0 && prefs.musicVolume <= 100) settings.preferences.musicVolume = prefs.musicVolume;
            if (objectLike(prefs.studio)) {
                Object.entries(prefs.studio).forEach(([key,value]) => {
                    if (studioKeys.has(key) && typeof value === 'string' && value.length <= 120) { if (!settings.preferences.studio) settings.preferences.studio = {}; settings.preferences.studio[key] = value; }
                });
            }
        }
        if (objectLike(source.reader)) {
            if (Number.isFinite(source.reader.fontSize) && source.reader.fontSize >= 15 && source.reader.fontSize <= 26) settings.reader.fontSize = source.reader.fontSize;
            if (Number.isFinite(source.reader.leading) && source.reader.leading >= 1.5 && source.reader.leading <= 2.2) settings.reader.leading = source.reader.leading;
        }
        if (objectLike(source.readerTools)) {
            if (Number.isInteger(source.readerTools.fontDelta) && source.readerTools.fontDelta >= -4 && source.readerTools.fontDelta <= 12) settings.readerTools.fontDelta = source.readerTools.fontDelta;
            if (typeof source.readerTools.focusEnabled === 'boolean') settings.readerTools.focusEnabled = source.readerTools.focusEnabled;
        }
        return {app:'AEON_CORE_PROFILE',version:1,settings};
    };
    window.AEON_PROFILE_SANITIZE = sanitize;
})();
