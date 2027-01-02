
if (window.top !== window.self) {
    try { window.top.location = window.self.location; } catch (e) {}
}

const aeonCoreLanguage = () => {
    const language = String(window.AEON_LANG || document.documentElement.lang || 'ru').toLowerCase();
    return language === 'en' || language.startsWith('en-') ? 'en' : language === 'uk' || language.startsWith('uk-') ? 'uk' : 'ru';
};
const aeonCoreText = (ru,en,uk) => {
    const language = aeonCoreLanguage();
    return language === 'en' ? en : language === 'uk' ? uk : ru;
};
window.AEON_CORE_LANGUAGE = aeonCoreLanguage;
window.AEON_CORE_TEXT = aeonCoreText;


const coreToastTranslations = new Map([
    ['Новая уникальная композиция запущена',['A new generative composition has started','Створено нову генеративну композицію']],
    ['Музыка приостановлена',['Music paused','Музику призупинено']],
    ['Генеративная музыка продолжена',['Generative music resumed','Генеративну музику відновлено']],
    ['Не удалось запустить аудио. Проверьте поддержку Web Audio API',['Audio could not start. Check Web Audio API support.','Не вдалося запустити аудіо. Перевірте підтримку Web Audio API.']],
    ['Авто-синтез остановлен',['Automatic synthesis stopped','Автосинтез зупинено']],
    ['Авто-синтез запущен (9 сек)',['Automatic synthesis started (9 sec)','Автосинтез запущено (9 с)']],
    ['Введите мастер-пароль',['Enter the master password','Введіть майстер-пароль']],
    ['Пароль сейфа должен содержать минимум 4 символа',['The vault password must contain at least 4 characters','Пароль сейфа має містити щонайменше 4 символи']],
    ['Сейф открыт, но контрольная метка не совпала',['The vault opened, but its integrity marker did not match','Сейф відкрито, але контрольна позначка не збігається']],
    ['Неверный мастер-пароль или повреждённый файл сейфа',['Incorrect master password or damaged vault file','Неправильний майстер-пароль або пошкоджений файл сейфа']],
    ['Сначала расшифруйте сейф паролем',['Unlock the vault with its password first','Спочатку розблокуйте сейф за допомогою пароля']],
    ['Мастер-пароль установлен • Сейф зашифрован AES-256-GCM',['Master password set • Vault encrypted with AES-256-GCM','Майстер-пароль встановлено • Сейф зашифровано за допомогою AES-256-GCM']],
    ['Не удалось зашифровать сейф: требуется браузер с поддержкой Web Crypto',['Could not encrypt the vault: a browser with Web Crypto support is required','Не вдалося зашифрувати сейф: потрібен браузер із підтримкою Web Crypto']],
    ['Мастер-пароль снят • Данные защищены ключом этого браузера',['Master password removed • Data protected by this browser’s key','Майстер-пароль знято • Дані захищено ключем цього браузера']],
    ['Сейф заблокирован • Данные скрыты до ввода пароля',['Vault locked • Data hidden until the password is entered','Сейф заблоковано • Дані приховано до введення пароля']],
    ['Сначала установите мастер-пароль',['Set a master password first','Спочатку встановіть майстер-пароль']],
    ['Сейф заблокирован • Откройте «Сейф» и введите мастер-пароль',['Vault locked • Open Vault and enter the master password','Сейф заблоковано • Відкрийте «Сейф» і введіть майстер-пароль']],
    ['Подписанный постер PNG сохранён',['Signed PNG poster saved','Підписаний постер PNG збережено']],
    ['Сначала откройте сейф',['Unlock the vault first','Спочатку відкрийте сейф']],
    ['Архив пуст',['The archive is empty','Архів порожній']],
    ['Зашифрованный контейнер .AEON экспортирован',['Encrypted .AEON container exported','Зашифрований контейнер .AEON експортовано']],
    ['Экспорт не выполнен: Web Crypto недоступен',['Export failed: Web Crypto is unavailable','Експорт не виконано: Web Crypto недоступний']],
    ['Архив JSON экспортирован',['JSON archive exported','Архів JSON експортовано']],
    ['Трактат сохранён в Markdown (.MD)',['Essay saved as Markdown (.MD)','Трактат збережено у Markdown (.MD)']],
    ['Не удалось прочитать выбранный файл',['Could not read the selected file','Не вдалося прочитати вибраний файл']],
    ['Новых записей нет: файл пуст или все блоки уже в архиве',['No new entries: the file is empty or all blocks are already in the archive','Нових записів немає: файл порожній або всі блоки вже є в архіві']]
]);
const localizeCoreToast = value => {
    const message = String(value ?? '');
    const language = aeonCoreLanguage();
    if (language === 'ru') return message;
    const exact = coreToastTranslations.get(message.trim());
    if (exact) return message.replace(message.trim(),exact[language === 'en' ? 0 : 1]);
    const volume = message.match(/^Громкость музыки:\s*(\d+)%$/);
    if (volume) return language === 'en' ? 'Music volume: '+volume[1]+'%' : 'Гучність музики: '+volume[1]+'%';
    const opened = message.match(/^Сейф открыт • Записей: (\d+)$/);
    if (opened) return language === 'en' ? 'Vault opened • Entries: '+opened[1] : 'Сейф відкрито • Записів: '+opened[1];
    const imported = message.match(/^Импортировано блоков: (\d+)$/);
    if (imported) return language === 'en' ? 'Blocks imported: '+imported[1] : 'Імпортовано блоків: '+imported[1];
    return typeof window.AEON_TRANSLATE === 'function' ? window.AEON_TRANSLATE(message,language) : message;
};

const escapeHtml = str => String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const isModalOpen = () => {
    const m = document.getElementById('modal-overlay');
    return m && m.style.display === 'flex';
};

const showToast = m => {
    if (typeof m === 'string') m = localizeCoreToast(m);
    const area = document.getElementById('toast-area');
    if (!area) return;
    const d = document.createElement('div');
    d.className = 'toast-msg';
    d.textContent = m;
    area.appendChild(d);
    setTimeout(() => d.remove(), 3400);
};

const spawnRipple = (btn, e) => {
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const wave = document.createElement('span');
    wave.className = 'ripple-wave';
    wave.style.width = wave.style.height = `${size}px`;
    const cx = e && e.clientX ? e.clientX - rect.left : rect.width / 2;
    const cy = e && e.clientY ? e.clientY - rect.top : rect.height / 2;
    wave.style.left = `${cx - size / 2}px`;
    wave.style.top = `${cy - size / 2}px`;
    btn.appendChild(wave);
    setTimeout(() => wave.remove(), 680);
};

document.addEventListener('contextmenu', e => {
    if (e.target.closest('.visual-box') || e.target.closest('.arch-img-wrap')) {
        e.preventDefault();
        showToast('⟁ ЗАЩИТА ЯДРА: Используйте легальный экспорт постера');
    }
});

document.addEventListener('dragstart', e => {
    if (e.target.tagName === 'CANVAS' || e.target.tagName === 'IMG') e.preventDefault();
});

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        if (isModalOpen()) closeModal();
        else if (zen) toggleZen();
        return;
    }
    if (isModalOpen()) return;
    const active = document.activeElement;
    if (active && (['INPUT', 'TEXTAREA', 'SELECT'].includes(active.tagName) || active.isContentEditable)) return;
    if (e.target && e.target.closest && e.target.closest('button, a, [role=button]')) return;
    if (e.key === 'ArrowRight' || e.code === 'Space') { e.preventDefault(); generateNew(); }
    if (e.key === 'ArrowLeft') goBack();
    if (e.key.toLowerCase() === 'z') toggleZen();
    if (e.key.toLowerCase() === 's' && currentBlock) toggleSave(currentBlock.id);
    if (e.key.toLowerCase() === 'l') copyLink();
});

document.addEventListener('copy', e => {
    const sel = window.getSelection().toString().trim();
    if (sel && sel.length > 15 && currentBlock && e.clipboardData) {
        e.preventDefault();
        const stamp = `\n\n[⟁ Синтезировано в AEON CORE • ID: #${currentBlock.id.toUpperCase()} • Школа: ${currentBlock.domain} • Sig: ${currentBlock.sig}]`;
        e.clipboardData.setData('text/plain', sel + stamp);
        showToast('Текст скопирован с цифровой подписью ядра');
    }
});

const manifestData = {
    name: "AEON CORE",
    short_name: "AEON",
    display: "standalone",
    background_color: "#050507",
    theme_color: "#050507",
    icons: [{
        src: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='black'/><text y='52%' x='50%' dominant-baseline='middle' text-anchor='middle' font-size='60' fill='white'>⟁</text></svg>",
        sizes: "any",
        type: "image/svg+xml"
    }]
};
const manLink = document.createElement('link');
manLink.rel = 'manifest';
manLink.href = 'data:application/manifest+json,' + encodeURIComponent(JSON.stringify(manifestData));
document.head.appendChild(manLink);

let actx, masterGain, droneGain, autoModeInt;
let musicScheduler = null, musicTracks = [], musicNextTrackAt = 0, musicCurrentTrack = null, musicSequence = 0;
const scales = [
    [0, 2, 4, 7, 9],
    [0, 2, 3, 5, 7, 8, 10],
    [0, 1, 4, 5, 7, 8, 11],
    [0, 3, 5, 7, 10],
    [0, 2, 5, 7, 9],
    [0, 2, 3, 7, 9],
    [0, 2, 4, 5, 7, 9, 11],
    [0, 2, 3, 5, 7, 9, 11],
    [0, 2, 3, 6, 7, 8, 11],
    [0, 2, 4, 6, 8, 10],
    [0, 1, 3, 4, 6, 7, 9, 10],
    [0, 2, 5, 7, 10]
];
const AUTO_DELAY = 9000;
const MUSIC_VOLUME_KEY = 'aeonCoreMusicVolume';
let musicVolume = (() => {
    try {
        const stored = localStorage.getItem(MUSIC_VOLUME_KEY);
        if (stored === null) return 58;
        const parsed = Number(stored);
        return Number.isFinite(parsed) ? Math.max(0, Math.min(100, parsed)) : 58;
    } catch (err) {
        return 58;
    }
})();

const applyMusicVolume = value => {
    const parsed = Number(value);
    musicVolume = Number.isFinite(parsed) ? Math.max(0, Math.min(100, parsed)) : 58;
    if (masterGain && actx && actx.state !== 'closed') {
        const now = actx.currentTime;
        masterGain.gain.cancelScheduledValues(now);
        masterGain.gain.setTargetAtTime(musicVolume / 100, now, 0.045);
    }
    const slider = document.getElementById('music-volume');
    const output = document.getElementById('music-volume-value');
    if (slider && Number(slider.value) !== musicVolume) slider.value = String(musicVolume);
    if (output) output.value = `${Math.round(musicVolume)}%`;
    try { localStorage.setItem(MUSIC_VOLUME_KEY, String(musicVolume)); } catch (err) {}
};

const initMusicVolumeControl = () => {
    const slider = document.getElementById('music-volume');
    if (!slider || slider.dataset.bound === 'true') return;
    slider.dataset.bound = 'true';
    slider.value = String(musicVolume);
    applyMusicVolume(musicVolume);
    slider.addEventListener('input', () => applyMusicVolume(slider.value));
    slider.addEventListener('change', () => showToast(`Громкость музыки: ${Math.round(musicVolume)}%`));
};

const pickMusicItem = items => items[Math.floor(Math.random() * items.length)];

const musicStyles = [
    { name: 'НЕБУЛА', pad: 'sine', lead: 'triangle', bass: 'sine', filter: 5200, pace: 0.92 },
    { name: 'ХРУСТАЛЬ', pad: 'triangle', lead: 'sine', bass: 'sine', filter: 7600, pace: 1.08 },
    { name: 'НОКТЮРН', pad: 'sawtooth', lead: 'triangle', bass: 'triangle', filter: 2100, pace: 0.84 },
    { name: 'ОРБИТА', pad: 'sine', lead: 'triangle', bass: 'triangle', filter: 4300, pace: 1.13 },
    { name: 'ЗАТМЕНИЕ', pad: 'triangle', lead: 'sawtooth', bass: 'sine', filter: 2900, pace: 0.96 },
    { name: 'АВРОРА', pad: 'sine', lead: 'sine', bass: 'triangle', filter: 6800, pace: 1.18 },
    { name: 'МОНОЛИТ', pad: 'sawtooth', lead: 'triangle', bass: 'sine', filter: 1700, pace: 0.78 },
    { name: 'ПРИЛИВ', pad: 'sine', lead: 'triangle', bass: 'sine', filter: 3900, pace: 1.02 },
    { name: 'МИНИМАЛ', pad: 'sine', lead: 'sine', bass: 'sine', filter: 3200, pace: 0.88 },
    { name: 'АМБИЕНТ', pad: 'triangle', lead: 'sine', bass: 'sine', filter: 4600, pace: 0.72 },
    { name: 'ПОЛИРИТМ', pad: 'triangle', lead: 'sawtooth', bass: 'triangle', filter: 5100, pace: 1.24 },
    { name: 'ГЛАСС', pad: 'sine', lead: 'triangle', bass: 'sine', filter: 8200, pace: 1.03 },
    { name: 'СОЛЯРИС', pad: 'sawtooth', lead: 'sine', bass: 'triangle', filter: 3600, pace: 0.98 },
    { name: 'КРИСТАЛЛ', pad: 'triangle', lead: 'triangle', bass: 'sine', filter: 7400, pace: 1.16 },
    { name: 'ТЕМПОРАЛ', pad: 'sine', lead: 'sawtooth', bass: 'sine', filter: 2450, pace: 0.81 },
    { name: 'ЭФИР', pad: 'sine', lead: 'triangle', bass: 'triangle', filter: 5900, pace: 1.11 },
    { name: 'ПУЛЬСАР', pad: 'sawtooth', lead: 'sine', bass: 'triangle', filter: 2800, pace: 1.28 },
    { name: 'ЛАБИРИНТ', pad: 'triangle', lead: 'sawtooth', bass: 'sine', filter: 4100, pace: 0.89 }
];

const musicProgressions = [
    [0, 4, 2, 5],
    [0, 3, 5, 2],
    [0, 5, 1, 4],
    [0, 2, 4, 3],
    [0, 6, 3, 4],
    [0, 3, 1, 5],
    [0, 2, 5, 3],
    [0, 4, 1, 3],
    [0, 1, 4, 2],
    [0, 5, 3, 1]
];

const musicGrooves = [
    { name: 'FLOW', notes: [0, 2, 4, 2, 1, 3, 4, 3], density: 0.54, arp: 0.48, volume: 0.009 },
    { name: 'PULSE', notes: [0, 0, 2, 4, 2, 0, 3, 4], density: 0.76, arp: 0.62, volume: 0.011 },
    { name: 'DRIFT', notes: [0, 3, 2, 4, 1, 4, 2, 3], density: 0.38, arp: 0.35, volume: 0.007 },
    { name: 'MOTION', notes: [0, 2, 1, 3, 4, 2, 3, 1], density: 0.68, arp: 0.72, volume: 0.008 },
    { name: 'GLASS', notes: [4, 2, 0, 2, 3, 1, 0, 1], density: 0.47, arp: 0.58, volume: 0.006 },
    { name: 'TIDE', notes: [0, 1, 3, 2, 4, 3, 1, 2], density: 0.59, arp: 0.44, volume: 0.01 },
    { name: 'ORBIT', notes: [0, 2, 4, 3, 2, 4, 1, 3], density: 0.63, arp: 0.66, volume: 0.008 },
    { name: 'STILL', notes: [0, 4, 2, 1, 0, 2, 3, 1], density: 0.31, arp: 0.3, volume: 0.005 }
];

const musicDegree = (scale, index) => {
    const octave = Math.floor(index / scale.length);
    return scale[index % scale.length] + octave * 12;
};

const addMusicVoice = (track, frequency, when, duration, settings = {}) => {
    if (!actx || !track || !Number.isFinite(frequency) || frequency <= 0) return;
    const osc = actx.createOscillator();
    const filter = actx.createBiquadFilter();
    const env = actx.createGain();
    const peak = Math.max(0.0002, settings.volume ?? 0.018);
    const attack = Math.max(0.006, settings.attack ?? 0.035);
    const endAt = when + Math.max(0.045, duration);
    const holdAt = Math.max(when + attack + 0.01, when + duration * (settings.holdRatio ?? 0.58));
    osc.type = settings.wave ?? 'sine';
    osc.frequency.setValueAtTime(frequency, when);
    if (settings.endFrequency && settings.endFrequency > 0) {
        osc.frequency.exponentialRampToValueAtTime(settings.endFrequency, Math.min(endAt, when + (settings.slideTime ?? 0.18)));
    }
    if (settings.detune) osc.detune.setValueAtTime(settings.detune, when);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(settings.cutoff ?? 6200, when);
    filter.Q.setValueAtTime(settings.q ?? 0.55, when);
    env.gain.setValueAtTime(0.0001, when);
    env.gain.exponentialRampToValueAtTime(peak, when + attack);
    env.gain.setValueAtTime(Math.max(0.0001, peak * (settings.sustain ?? 0.68)), holdAt);
    env.gain.exponentialRampToValueAtTime(0.0001, endAt);
    osc.connect(filter);
    filter.connect(env);
    env.connect(track.gain);
    osc.start(when);
    osc.stop(endAt + 0.035);
};

const createMusicTrack = () => {
    if (!actx || !masterGain) return;
    const previous = musicCurrentTrack;
    const styleChoices = musicStyles.filter(item => !previous || item.name !== previous.style.name);
    const scaleChoices = scales.filter(item => !previous || item.join(',') !== previous.scaleKey);
    const progressionChoices = musicProgressions.filter(item => !previous || item.join(',') !== previous.progressionKey);
    const style = pickMusicItem(styleChoices.length ? styleChoices : musicStyles);
    const scale = pickMusicItem(scaleChoices.length ? scaleChoices : scales);
    const progression = pickMusicItem(progressionChoices.length ? progressionChoices : musicProgressions);
    const groove = pickMusicItem(musicGrooves);
    const bpm = Math.round((66 + Math.random() * 56) * style.pace);
    const beat = 60 / bpm;
    const bars = pickMusicItem([12, 16, 16, 20, 24]);
    const duration = bars * 4 * beat;
    const root = 84 + Math.random() * 82;
    const startAt = actx.currentTime + 0.12;
    const endAt = startAt + duration;
    const fade = Math.min(3.6, duration * 0.14);
    const trackGain = actx.createGain();
    trackGain.gain.setValueAtTime(0.0001, startAt);
    trackGain.gain.linearRampToValueAtTime(0.72, startAt + fade);
    trackGain.gain.setValueAtTime(0.72, endAt - fade);
    trackGain.gain.linearRampToValueAtTime(0.0001, endAt);
    trackGain.connect(masterGain);

    const track = {
        gain: trackGain,
        startAt,
        endAt,
        style,
        groove,
        scaleKey: scale.join(','),
        progressionKey: progression.join(','),
        label: `${style.name} • ${groove.name} • ${bpm} BPM • ${++musicSequence}`
    };

    for (let bar = 0; bar < bars; bar++) {
        const barAt = startAt + bar * 4 * beat;
        const progressionIndex = Math.floor(bar / 4) % progression.length;
        const chordRoot = progression[progressionIndex] % scale.length;
        const chordDuration = beat * 3.8;
        const chordNotes = [chordRoot, chordRoot + 2, chordRoot + 4];

        chordNotes.forEach((degree, index) => {
            const semitones = musicDegree(scale, degree);
            const frequency = root * Math.pow(2, semitones / 12 + 1);
            addMusicVoice(track, frequency, barAt, chordDuration, {
                wave: style.pad,
                volume: index === 0 ? 0.013 : 0.009,
                attack: 0.7,
                holdRatio: 0.56,
                sustain: 0.76,
                cutoff: style.filter,
                detune: index === 2 ? 4 : -3
            });
        });

        for (let beatIndex = 0; beatIndex < 4; beatIndex += 2) {
            const bassAt = barAt + beatIndex * beat;
            const bassDegree = musicDegree(scale, chordRoot);
            const bassFrequency = root * Math.pow(2, bassDegree / 12 - 1);
            addMusicVoice(track, bassFrequency, bassAt, beat * 1.72, {
                wave: style.bass,
                volume: 0.052,
                attack: 0.045,
                sustain: 0.55,
                cutoff: 850
            });
        }

        for (let beatIndex = 0; beatIndex < 4; beatIndex++) {
            const pulseAt = barAt + beatIndex * beat;
            if (beatIndex === 0 || beatIndex === 2) {
                addMusicVoice(track, 92 + Math.random() * 18, pulseAt, 0.2, {
                    wave: 'sine',
                    volume: 0.018,
                    attack: 0.008,
                    sustain: 0.18,
                    endFrequency: 43,
                    slideTime: 0.15,
                    cutoff: 240
                });
            }
        }

        for (let step = 0; step < 8; step++) {
            if (Math.random() > groove.density) continue;
            const melodyIndex = Math.floor(Math.random() * scale.length) + (Math.random() > 0.58 ? scale.length : 0);
            const semitones = musicDegree(scale, melodyIndex);
            const noteAt = barAt + step * beat / 2;
            const noteLength = beat * (0.22 + Math.random() * 0.42);
            const noteFrequency = root * Math.pow(2, semitones / 12 + 2);
            addMusicVoice(track, noteFrequency, noteAt, noteLength, {
                wave: style.lead,
                volume: 0.012 + Math.random() * 0.014,
                attack: 0.018,
                sustain: 0.22,
                cutoff: style.filter,
                detune: Math.random() * 8 - 4
            });
            if (Math.random() > 0.84) {
                addMusicVoice(track, noteFrequency * 1.5, noteAt + beat * 0.08, noteLength * 0.72, {
                    wave: 'sine',
                    volume: 0.006,
                    attack: 0.025,
                    sustain: 0.2,
                    cutoff: style.filter + 900
                });
            }
        }

        for (let step = 0; step < 8; step++) {
            if (Math.random() > groove.arp) continue;
            const arpDegree = (chordRoot + groove.notes[step]) % scale.length;
            const arpOctave = step % 4 === 3 ? 2 : 1;
            const arpFrequency = root * Math.pow(2, musicDegree(scale, arpDegree) / 12 + arpOctave);
            const arpAt = barAt + step * beat / 2 + beat * (Math.random() * 0.035);
            addMusicVoice(track, arpFrequency, arpAt, beat * (0.17 + Math.random() * 0.15), {
                wave: style.lead,
                volume: groove.volume * (0.72 + Math.random() * 0.48),
                attack: 0.012 + Math.random() * 0.028,
                sustain: 0.16 + Math.random() * 0.12,
                cutoff: Math.min(9000, style.filter + 500),
                detune: Math.random() * 12 - 6
            });
            if (step === 2 || step === 6) {
                addMusicVoice(track, arpFrequency * 2, arpAt + beat * 0.035, beat * 0.12, {
                    wave: 'sine',
                    volume: groove.volume * 0.24,
                    attack: 0.01,
                    sustain: 0.12,
                    cutoff: 9000
                });
            }
        }
    }

    musicTracks.push(track);
    musicCurrentTrack = track;
    musicNextTrackAt = endAt - fade;
    const indicator = document.getElementById('music-track-name');
    const indicatorWrap = document.getElementById('music-track-indicator');
    if (indicator) indicator.textContent = aeonCoreText('СЕЙЧАС ИГРАЕТ:','NOW PLAYING:','ЗАРАЗ ВІДТВОРЮЄТЬСЯ:') + ' ' + (typeof window.AEON_TRANSLATE === 'function' ? window.AEON_TRANSLATE(track.label,aeonCoreLanguage()) : track.label);
    if (indicatorWrap) indicatorWrap.classList.add('active');
    syncAudioButton();
};

const startAudioGen = () => {
    if (!actx || actx.state === 'closed') {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) throw new Error('Web Audio API is not supported');
        actx = new AudioContextClass();
        masterGain = actx.createGain();
        masterGain.gain.value = musicVolume / 100;
        masterGain.connect(actx.destination);
        actx.onstatechange = () => syncAudioButton();
        droneGain = null;
        musicTracks = [];
        musicCurrentTrack = null;
        musicNextTrackAt = 0;
    }
    if (actx.state === 'suspended') actx.resume().catch(() => {});
    if (!musicCurrentTrack) createMusicTrack();
    if (!musicScheduler) {
        musicScheduler = window.setInterval(() => {
            if (!actx || actx.state !== 'running') return;
            const now = actx.currentTime;
            musicTracks = musicTracks.filter(track => {
                if (now <= track.endAt + 0.6) return true;
                try { track.gain.disconnect(); } catch (err) {}
                return false;
            });
            if (musicNextTrackAt && now >= musicNextTrackAt) createMusicTrack();
        }, 220);
    }
};


const playSynthPulse = (hue) => {
    if (!actx || actx.state !== 'running') return;
    const base = 185 + (hue % 180);
    [1, 1.5, 2].forEach((mult, idx) => {
        const o = actx.createOscillator();
        const g = actx.createGain();
        o.type = idx === 0 ? 'sine' : 'triangle';
        o.frequency.setValueAtTime(base * mult, actx.currentTime);
        o.frequency.exponentialRampToValueAtTime(base * mult * 1.12, actx.currentTime + 0.6);
        g.gain.setValueAtTime(0.001, actx.currentTime);
        g.gain.linearRampToValueAtTime(0.032 / (idx + 1), actx.currentTime + 0.14);
        g.gain.exponentialRampToValueAtTime(0.0008, actx.currentTime + 0.72);
        o.connect(g);
        g.connect(masterGain);
        o.start();
        o.stop(actx.currentTime + 0.75);
    });
};

window.initSystem = () => {
    const scr = document.getElementById('init-screen');
    if (scr.dataset.initialized === 'true') return;
    scr.dataset.initialized = 'true';
    scr.style.opacity = '0';
    scr.style.transform = 'scale(1.04)';
    setTimeout(() => { scr.style.display = 'none'; }, 900);
    try {
        if (localStorage.getItem('aeonCoreMusicEnabled') !== 'false') startAudioGen();
        syncAudioButton();
    } catch (err) {
        showToast('Звук недоступен в этом браузере — остальные функции работают');
        syncAudioButton();
    }
    drawLib();
    draw();
};

const syncAudioButton = () => {
    const btn = document.getElementById('audio-toggle');
    const active = Boolean(actx && actx.state === 'running');
    const language=aeonCoreLanguage();
    const english=language==='en';
    const ukrainian=language==='uk';
    if (btn) {
        btn.textContent = active ? '♫' : '♪';
        btn.title = english
            ? (active?'Pause continuous generative music':'Resume generative music')
            : ukrainian
                ? (active?'Призупинити безперервну генеративну музику':'Продовжити генеративну музику')
                : (active?'Приостановить непрерывную генеративную музыку':'Продолжить генеративную музыку');
        btn.setAttribute('aria-label',english?'Toggle generative music':ukrainian?'Перемкнути генеративну музику':'Переключить генеративную музыку');
        btn.setAttribute('aria-pressed', String(active));
    }
    const indicator = document.getElementById('music-track-indicator');
    const label = document.getElementById('music-track-name');
    if (indicator) indicator.classList.toggle('active', active);
    if (label && !musicCurrentTrack) label.textContent = aeonCoreText('МУЗЫКА ОЖИДАЕТ ЗАПУСКА','MUSIC IS WAITING TO START','МУЗИКА ОЧІКУЄ НА ЗАПУСК');
    else if (label && musicCurrentTrack) {
        const trackName = typeof window.AEON_TRANSLATE === 'function' ? window.AEON_TRANSLATE(musicCurrentTrack.label,language) : musicCurrentTrack.label;
        label.textContent = (active ? aeonCoreText('СЕЙЧАС ИГРАЕТ:','NOW PLAYING:','ЗАРАЗ ВІДТВОРЮЄТЬСЯ:') : aeonCoreText('ПАУЗА:','PAUSED:','ПРИЗУПИНЕНО:')) + ' ' + trackName;
    }
};

window.addEventListener('aeon:languagechange',syncAudioButton);

initMusicVolumeControl();

window.toggleAudio = async () => {
    try {
        if (!actx || actx.state === 'closed') {
            startAudioGen();
            showToast('Новая уникальная композиция запущена');
        } else if (actx.state === 'running') {
            await actx.suspend();
            showToast('Музыка приостановлена');
        } else {
            await actx.resume();
            if (!musicCurrentTrack) createMusicTrack();
            showToast('Генеративная музыка продолжена');
        }
    } catch (err) {
        showToast('Не удалось запустить аудио. Проверьте поддержку Web Audio API');
    }
    syncAudioButton();
};

const triggerAutoProgress = () => {
    const bar = document.getElementById('auto-progress');
    bar.style.animation = 'none';
    bar.offsetHeight;
    bar.style.animation = `progressAnim ${AUTO_DELAY}ms linear forwards`;
};

window.toggleAuto = () => {
    const btn = document.getElementById('auto-toggle');
    const bar = document.getElementById('auto-progress');
    if (autoModeInt) {
        clearInterval(autoModeInt);
        autoModeInt = null;
        btn.classList.remove('auto-active');
        bar.classList.remove('auto-progress-active');
        bar.style.animation = 'none';
        showToast('Авто-синтез остановлен');
    } else {
        btn.classList.add('auto-active');
        bar.classList.add('auto-progress-active');
        triggerAutoProgress();
        autoModeInt = setInterval(() => { generateNew(); triggerAutoProgress(); }, AUTO_DELAY);
        showToast('Авто-синтез запущен (9 сек)');
    }
};

const playClick = () => {
    if (!actx || actx.state !== 'running') return;
    const o = actx.createOscillator();
    const g = actx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(760, actx.currentTime);
    o.frequency.exponentialRampToValueAtTime(210, actx.currentTime + 0.045);
    g.gain.setValueAtTime(0.08, actx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, actx.currentTime + 0.045);
    o.connect(g);
    g.connect(masterGain);
    o.start();
    o.stop(actx.currentTime + 0.045);
};

document.addEventListener('click', e => {
    const targetBtn = e.target.closest('.btn');
    if (targetBtn) spawnRipple(targetBtn, e);
    if (e.target.closest('.btn, .preview-card, .arch-card, .logo, .legal-links a, .shield-badge')) playClick();
});

let touchstartX = 0, touchendX = 0;
document.addEventListener('touchstart', e => touchstartX = e.changedTouches[0].screenX, { passive: true });
document.addEventListener('touchend', e => {
    if (isModalOpen()) return;
    touchendX = e.changedTouches[0].screenX;
    if (touchendX < touchstartX - 75) generateNew();
    if (touchendX > touchstartX + 75) goBack();
}, { passive: true });

const hashStr = s => {
    let h = 0x811c9dc5;
    for (let i = 0; i < s.length; i++) {
        h ^= s.charCodeAt(i);
        h = Math.imul(h, 0x01000193);
    }
    return h >>> 0;
};

const computeSig = str => {
    const h1 = hashStr(str + '::AEON_SALT_2026').toString(16).padStart(8, '0');
    const h2 = hashStr(str.split('').reverse().join('') + '::CORE_V7').toString(16).padStart(8, '0');
    const h3 = hashStr(str.length + '::AEON_INTEGRITY_512').toString(16).padStart(8, '0');
    const h4 = hashStr(str.slice(0, Math.ceil(str.length / 2)) + '::AEON_SHIELD').toString(16).padStart(8, '0');
    return (h1 + h2 + h3 + h4).toUpperCase();
};

const multiLayerEncryptText = (str, keyStr) => {
    let k1 = hashStr(keyStr + '::L1');
    let k2 = hashStr(keyStr.split('').reverse().join('') + '::L2');
    const out = [];
    for (let i = 0; i < str.length; i++) {
        k1 = (Math.imul(k1, 1664525) + 1013904223) >>> 0;
        k2 = (Math.imul(k2, 22695477) + 1) >>> 0;
        const rot = ((i * 7) + (k2 & 15)) & 15;
        let code = str.charCodeAt(i) ^ (k1 & 0xffff);
        code = ((code << rot) | (code >>> (16 - rot))) & 0xffff;
        code = code ^ (k2 & 0xffff);
        out.push(code.toString(16).padStart(4, '0'));
    }
    return out.join('');
};

const multiLayerDecryptText = (hex, keyStr) => {
    if (!hex || hex.length % 4 !== 0) return null;
    let k1 = hashStr(keyStr + '::L1');
    let k2 = hashStr(keyStr.split('').reverse().join('') + '::L2');
    let res = '';
    for (let i = 0; i < hex.length; i += 4) {
        k1 = (Math.imul(k1, 1664525) + 1013904223) >>> 0;
        k2 = (Math.imul(k2, 22695477) + 1) >>> 0;
        const idx = i / 4;
        const rot = ((idx * 7) + (k2 & 15)) & 15;
        let code = parseInt(hex.slice(i, i + 4), 16);
        if (Number.isNaN(code)) return null;
        code = code ^ (k2 & 0xffff);
        code = ((code >>> rot) | (code << (16 - rot))) & 0xffff;
        code = code ^ (k1 & 0xffff);
        res += String.fromCharCode(code);
    }
    return res;
};

const getOrCreateDeviceEntropy = () => {
    let devKey = localStorage.getItem('aeonCoreDeviceEntropy');
    if (!devKey || devKey.length < 32) {
        const arr = new Uint8Array(32);
        crypto.getRandomValues(arr);
        devKey = Array.from(arr, b => b.toString(16).padStart(2, '0')).join('');
        localStorage.setItem('aeonCoreDeviceEntropy', devKey);
    }
    return 'AEON_DEVICE_SHIELD::' + devKey;
};

let vaultPassphrase = '';
let isVaultLocked = false;

const bufToB64 = buf => {
    const bytes = new Uint8Array(buf);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
};

const b64ToBuf = b64 => Uint8Array.from(atob(b64), c => c.charCodeAt(0));

const deriveAesKey = async (pass, saltBytes, iterations = 210000) => {
    const enc = new TextEncoder();
    const keyMaterial = await window.crypto.subtle.importKey('raw', enc.encode(pass), 'PBKDF2', false, ['deriveKey']);
    return window.crypto.subtle.deriveKey(
        { name: 'PBKDF2', salt: saltBytes, iterations, hash: 'SHA-512' },
        keyMaterial,
        { name: 'AES-GCM', length: 256 },
        false,
        ['encrypt', 'decrypt']
    );
};

const vaultKdfIterations = 220000;
const vaultAad = 'AEON_CORE_VAULT_V4|AES-256-GCM|PBKDF2-HMAC-SHA512|220000';

const encryptPayloadObject = async (plainObj, secretKey, isCustomPass) => {
    const rawJson = JSON.stringify(plainObj);
    const sig = computeSig(rawJson);
    if (window.crypto && window.crypto.subtle) {
        const salt = window.crypto.getRandomValues(new Uint8Array(24));
        const iv = window.crypto.getRandomValues(new Uint8Array(12));
        const key = await deriveAesKey(secretKey, salt, vaultKdfIterations);
        const cipher = await window.crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: new TextEncoder().encode(vaultAad), tagLength: 128 }, key, new TextEncoder().encode(rawJson));
        return {
            v: 4,
            algo: 'AES-256-GCM+PBKDF2-SHA512',
            kdf: 'PBKDF2-HMAC-SHA512',
            kdfIterations: vaultKdfIterations,
            aadVersion: 1,
            enc: Boolean(isCustomPass),
            salt: bufToB64(salt),
            iv: bufToB64(iv),
            cipher: bufToB64(cipher),
            sig
        };
    }
    throw new Error('Web Crypto API unavailable; refusing to create weak fallback encryption');
};

const decryptPayloadObject = async (pkg, secretKey) => {
    let jsonStr = '';
    if (pkg.fallback) {
        jsonStr = multiLayerDecryptText(pkg.data, secretKey);
    } else if (pkg.salt && pkg.iv && pkg.cipher && window.crypto && window.crypto.subtle) {
        const isV4 = pkg.v === 4;
        if (isV4 && (pkg.kdf !== 'PBKDF2-HMAC-SHA512' || pkg.kdfIterations !== vaultKdfIterations || pkg.aadVersion !== 1)) throw new Error('unsupported_vault_parameters');
        const iterations = isV4 ? vaultKdfIterations : 210000;
        const key = await deriveAesKey(secretKey, b64ToBuf(pkg.salt), iterations);
        const parameters = isV4
            ? {name:'AES-GCM',iv:b64ToBuf(pkg.iv),additionalData:new TextEncoder().encode(vaultAad),tagLength:128}
            : {name:'AES-GCM',iv:b64ToBuf(pkg.iv)};
        const plainBuf = await window.crypto.subtle.decrypt(parameters, key, b64ToBuf(pkg.cipher));
        jsonStr = new TextDecoder().decode(plainBuf);
    }
    if (!jsonStr) throw new Error('decrypt_failed');
    const items = JSON.parse(jsonStr);
    const validSig = !pkg.sig || pkg.sig === computeSig(jsonStr);
    return { items, validSig };
};

const persistVault = async () => {
    const activeSecret = vaultPassphrase || getOrCreateDeviceEntropy();
    const pkg = await encryptPayloadObject(db, activeSecret, Boolean(vaultPassphrase));
    localStorage.setItem('aeonCoreVault_v3', JSON.stringify(pkg));
    updateShieldUI();
};

const updateShieldUI = () => {
    const dot = document.getElementById('shield-dot');
    const lbl = document.getElementById('shield-label');
    if (!dot || !lbl) return;
    if (isVaultLocked) {
        dot.classList.add('locked');
        lbl.textContent = aeonCoreText('СЕЙФ: AES-256 ЗАБЛОКИРОВАН','VAULT: AES-256 LOCKED','СЕЙФ: AES-256 ЗАБЛОКОВАНО');
    } else if (vaultPassphrase) {
        dot.classList.remove('locked');
        lbl.textContent = aeonCoreText('СЕЙФ: AES-256 • МАСТЕР-ПАРОЛЬ','VAULT: AES-256 MASTER KEY','СЕЙФ: AES-256 • МАЙСТЕР-ПАРОЛЬ');
    } else {
        dot.classList.remove('locked');
        lbl.textContent = aeonCoreText('СЕЙФ: AES-256 & SHA-512','VAULT: AES-256 & SHA-512','СЕЙФ: AES-256 & SHA-512');
    }
};

window.addEventListener('aeon:languagechange',updateShieldUI);

const ID_CHARS = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
const genId = () => {
    const buf = new Uint8Array(21);
    crypto.getRandomValues(buf);
    const len = 6 + (buf[0] % 15);
    let out = '';
    for (let i = 1; i <= len; i++) {
        out += ID_CHARS[buf[i] % ID_CHARS.length];
    }
    return out;
};

let seed = 0;
const setSeed = i => { seed = hashStr(i); };
const rand = () => {
    seed = Math.imul(seed, 1664525) + 1013904223 | 0;
    return ((seed >>> 0) / 4294967296);
};
const rInt = (min, max) => Math.floor(rand() * (max - min + 1)) + min;
const rArr = arr => arr[rInt(0, arr.length - 1)];

const gf = (g, f, m, n) => g === 'f' ? f : (g === 'm' ? m : n);

const subjects = [
    { w: "Истина", g: "f", gen: "истины", ins: "истиной", domain: "ЭПИСТЕМОЛОГИЯ", motif: "mandala", archPool: [0, 11, 13, 15] },
    { w: "Свобода", g: "f", gen: "свободы", ins: "свободой", domain: "ЭКЗИСТЕНЦИАЛИЗМ", motif: "lemniscate", archPool: [3, 6, 11, 14] },
    { w: "Судьба", g: "f", gen: "судьбы", ins: "судьбой", domain: "МЕТАФИЗИКА", motif: "astrolabe", archPool: [0, 8, 11, 15] },
    { w: "Реальность", g: "f", gen: "реальности", ins: "реальностью", domain: "ОНТОЛОГИЯ", motif: "hypercube", archPool: [4, 7, 10, 13] },
    { w: "Пустота", g: "f", gen: "пустоты", ins: "пустотой", domain: "МЕТАФИЗИКА ПУСТОТЫ", motif: "singularity", archPool: [6, 9, 12, 13] },
    { w: "Осознанность", g: "f", gen: "осознанности", ins: "осознанностью", domain: "ФЕНОМЕНОЛОГИЯ", motif: "mandala", archPool: [0, 5, 11, 13] },
    { w: "Смерть", g: "f", gen: "смерти", ins: "смертью", domain: "ОНТОЛОГИЯ ПРЕДЕЛА", motif: "singularity", archPool: [6, 8, 12, 14] },
    { w: "Жизнь", g: "f", gen: "жизни", ins: "жизнью", domain: "ВИТАЛЬНЫЙ ПОТОК", motif: "lemniscate", archPool: [3, 5, 11, 14] },
    { w: "Воля", g: "f", gen: "воли", ins: "волей", domain: "ФИЛОСОФИЯ ДЕЙСТВИЯ", motif: "triangle", archPool: [1, 4, 7, 14] },
    { w: "Энтропия", g: "f", gen: "энтропии", ins: "энтропией", domain: "ДИНАМИКА ХАОСА", motif: "prism", archPool: [2, 7, 12, 14] },
    { w: "Память", g: "f", gen: "памяти", ins: "памятью", domain: "ТЕМПОРАЛЬНОСТЬ", motif: "astrolabe", archPool: [1, 3, 8, 15] },
    { w: "Иллюзия", g: "f", gen: "иллюзии", ins: "иллюзией", domain: "КОГНИТИВНАЯ ОПТИКА", motif: "prism", archPool: [2, 7, 10, 13] },
    { w: "Сингулярность", g: "f", gen: "сингулярности", ins: "сингулярностью", domain: "КОСМОЛОГИЯ СМЫСЛА", motif: "singularity", archPool: [0, 8, 12, 15] },
    { w: "Вечность", g: "f", gen: "вечности", ins: "вечностью", domain: "ТЕМПОРАЛЬНОСТЬ", motif: "lemniscate", archPool: [0, 6, 8, 15] },
    { w: "Материя", g: "f", gen: "материи", ins: "материей", domain: "ФИЗИКА БЫТИЯ", motif: "hypercube", archPool: [1, 4, 10, 14] },
    { w: "Бесконечность", g: "f", gen: "бесконечности", ins: "бесконечностью", domain: "КОСМОЛОГИЯ СМЫСЛА", motif: "lemniscate", archPool: [3, 6, 8, 11] },
    { w: "Гармония", g: "f", gen: "гармонии", ins: "гармонией", domain: "ЭСТЕТИКА ПОРЯДКА", motif: "mandala", archPool: [0, 9, 11, 13] },
    { w: "Логика", g: "f", gen: "логики", ins: "логикой", domain: "СТРУКТУРА РАЗУМА", motif: "hypercube", archPool: [1, 4, 5, 10] },
    { w: "Система", g: "f", gen: "системы", ins: "системой", domain: "КИБЕРНЕТИКА", motif: "neural", archPool: [1, 4, 5, 10] },
    { w: "Эволюция", g: "f", gen: "эволюции", ins: "эволюцией", domain: "СТАНОВЛЕНИЕ", motif: "astrolabe", archPool: [3, 5, 8, 11] },
    { w: "Абстракция", g: "f", gen: "абстракции", ins: "абстракцией", domain: "ЧИСТАЯ ФОРМА", motif: "triangle", archPool: [4, 7, 10, 13] },
    { w: "Симуляция", g: "f", gen: "симуляции", ins: "симуляцией", domain: "ЦИФРОВАЯ ОНТОЛОГИЯ", motif: "hypercube", archPool: [2, 4, 5, 10] },
    { w: "Трансцендентность", g: "f", gen: "трансцендентности", ins: "трансцендентностью", domain: "МЕТАФИЗИКА", motif: "singularity", archPool: [0, 6, 12, 15] },
    { w: "Архитектура", g: "f", gen: "архитектуры", ins: "архитектурой", domain: "СТРУКТУРА РАЗУМА", motif: "hypercube", archPool: [1, 4, 10, 11] },
    { w: "Тишина", g: "f", gen: "тишины", ins: "тишиной", domain: "МЕТАФИЗИКА ПУСТОТЫ", motif: "singularity", archPool: [6, 9, 12, 13] },
    { w: "Асимметрия", g: "f", gen: "асимметрии", ins: "асимметрией", domain: "ДИНАМИКА ХАОСА", motif: "prism", archPool: [2, 3, 7, 14] },
    { w: "Нейросеть", g: "f", gen: "нейросети", ins: "нейросетью", domain: "КИБЕРНЕТИКА", motif: "neural", archPool: [2, 5, 10, 13] },
    { w: "Метафизика", g: "f", gen: "метафизики", ins: "метафизикой", domain: "МЕТАФИЗИКА", motif: "astrolabe", archPool: [0, 10, 13, 15] },
    { w: "Интуиция", g: "f", gen: "интуиции", ins: "интуицией", domain: "ФЕНОМЕНОЛОГИЯ", motif: "mandala", archPool: [2, 5, 9, 14] },
    { w: "Симметрия", g: "f", gen: "симметрии", ins: "симметрией", domain: "ЭСТЕТИКА ПОРЯДКА", motif: "mandala", archPool: [0, 4, 11, 13] },
    { w: "Бездна", g: "f", gen: "бездны", ins: "бездной", domain: "ОНТОЛОГИЯ ПРЕДЕЛА", motif: "singularity", archPool: [6, 8, 12, 15] },
    { w: "Матрица", g: "f", gen: "матрицы", ins: "матрицей", domain: "ЦИФРОВАЯ ОНТОЛОГИЯ", motif: "neural", archPool: [1, 4, 5, 10] },
    { w: "Гравитация", g: "f", gen: "гравитации", ins: "гравитацией", domain: "ФИЗИКА БЫТИЯ", motif: "singularity", archPool: [3, 8, 12, 14] },
    { w: "Диалектика", g: "f", gen: "диалектики", ins: "диалектикой", domain: "ЭПИСТЕМОЛОГИЯ", motif: "lemniscate", archPool: [2, 7, 10, 13] },
    { w: "Неизбежность", g: "f", gen: "неизбежности", ins: "неизбежностью", domain: "ТЕМПОРАЛЬНОСТЬ", motif: "astrolabe", archPool: [1, 8, 12, 15] },
    { w: "Целостность", g: "f", gen: "целостности", ins: "целостностью", domain: "ОНТОЛОГИЯ", motif: "mandala", archPool: [0, 11, 13, 15] },
    { w: "Мудрость", g: "f", gen: "мудрости", ins: "мудростью", domain: "ЭТИКА СОЗЕРЦАНИЯ", motif: "mandala", archPool: [0, 11, 13, 15] },
    { w: "Совесть", g: "f", gen: "совести", ins: "совестью", domain: "ЭТИКА СОЗЕРЦАНИЯ", motif: "triangle", archPool: [0, 1, 11, 14] },
    { w: "Хаос", g: "m", gen: "хаоса", ins: "хаосом", domain: "ДИНАМИКА ХАОСА", motif: "prism", archPool: [2, 3, 7, 14] },
    { w: "Код", g: "m", gen: "кода", ins: "кодом", domain: "ЦИФРОВАЯ ОНТОЛОГИЯ", motif: "neural", archPool: [1, 4, 5, 10] },
    { w: "Разум", g: "m", gen: "разума", ins: "разумом", domain: "ФЕНОМЕНОЛОГИЯ", motif: "neural", archPool: [0, 5, 10, 13] },
    { w: "Абсолют", g: "m", gen: "абсолюта", ins: "абсолютом", domain: "МЕТАФИЗИКА", motif: "mandala", archPool: [0, 6, 12, 13] },
    { w: "Парадокс", g: "m", gen: "парадокса", ins: "парадоксом", domain: "ЭПИСТЕМОЛОГИЯ", motif: "lemniscate", archPool: [2, 7, 10, 13] },
    { w: "Горизонт", g: "m", gen: "горизонта", ins: "горизонтом", domain: "КОСМОЛОГИЯ СМЫСЛА", motif: "singularity", archPool: [6, 8, 12, 15] },
    { w: "Алгоритм", g: "m", gen: "алгоритма", ins: "алгоритмом", domain: "КИБЕРНЕТИКА", motif: "hypercube", archPool: [1, 4, 5, 11] },
    { w: "Импульс", g: "m", gen: "импульса", ins: "импульсом", domain: "СТАНОВЛЕНИЕ", motif: "triangle", archPool: [2, 9, 14, 15] },
    { w: "Смысл", g: "m", gen: "смысла", ins: "смыслом", domain: "ЭПИСТЕМОЛОГИЯ", motif: "mandala", archPool: [0, 5, 11, 13] },
    { w: "Вакуум", g: "m", gen: "вакуума", ins: "вакуумом", domain: "МЕТАФИЗИКА ПУСТОТЫ", motif: "singularity", archPool: [6, 9, 12, 14] },
    { w: "Спектр", g: "m", gen: "спектра", ins: "спектром", domain: "КОГНИТИВНАЯ ОПТИКА", motif: "prism", archPool: [2, 7, 9, 13] },
    { w: "Цикл", g: "m", gen: "цикла", ins: "циклом", domain: "ТЕМПОРАЛЬНОСТЬ", motif: "astrolabe", archPool: [0, 3, 8, 15] },
    { w: "Наблюдатель", g: "m", gen: "наблюдателя", ins: "наблюдателем", domain: "ФЕНОМЕНОЛОГИЯ", motif: "triangle", archPool: [0, 5, 12, 15] },
    { w: "Контур", g: "m", gen: "контура", ins: "контуром", domain: "СТРУКТУРА РАЗУМА", motif: "hypercube", archPool: [1, 4, 10, 14] },
    { w: "Резонанс", g: "m", gen: "резонанса", ins: "резонансом", domain: "ЭСТЕТИКА ПОРЯДКА", motif: "mandala", archPool: [0, 2, 9, 13] },
    { w: "Вектор", g: "m", gen: "вектора", ins: "вектором", domain: "ФИЛОСОФИЯ ДЕЙСТВИЯ", motif: "triangle", archPool: [1, 4, 14, 15] },
    { w: "Синтез", g: "m", gen: "синтеза", ins: "синтезом", domain: "ЭПИСТЕМОЛОГИЯ", motif: "neural", archPool: [0, 5, 11, 13] },
    { w: "Логос", g: "m", gen: "логоса", ins: "логосом", domain: "ОНТОЛОГИЯ", motif: "mandala", archPool: [0, 1, 11, 15] },
    { w: "Фрактал", g: "m", gen: "фрактала", ins: "фракталом", domain: "КОСМОЛОГИЯ СМЫСЛА", motif: "lemniscate", archPool: [3, 8, 11, 13] },
    { w: "Монолит", g: "m", gen: "монолита", ins: "монолитом", domain: "ОНТОЛОГИЯ ПРЕДЕЛА", motif: "hypercube", archPool: [1, 4, 6, 10] },
    { w: "Выбор", g: "m", gen: "выбора", ins: "выбором", domain: "ЭКЗИСТЕНЦИАЛИЗМ", motif: "triangle", archPool: [1, 4, 7, 14] },
    { w: "Опыт", g: "m", gen: "опыта", ins: "опытом", domain: "ФЕНОМЕНОЛОГИЯ", motif: "astrolabe", archPool: [3, 5, 8, 15] },
    { w: "Время", g: "n", gen: "времени", ins: "временем", domain: "ТЕМПОРАЛЬНОСТЬ", motif: "astrolabe", archPool: [3, 6, 8, 15] },
    { w: "Бытие", g: "n", gen: "бытия", ins: "бытием", domain: "ОНТОЛОГИЯ", motif: "mandala", archPool: [0, 6, 11, 13] },
    { w: "Сознание", g: "n", gen: "сознания", ins: "сознанием", domain: "ФЕНОМЕНОЛОГИЯ", motif: "neural", archPool: [0, 5, 10, 13] },
    { w: "Ничто", g: "n", gen: "ничто", ins: "ничто", domain: "МЕТАФИЗИКА ПУСТОТЫ", motif: "singularity", archPool: [6, 9, 12, 13] },
    { w: "Молчание", g: "n", gen: "молчания", ins: "молчанием", domain: "МЕТАФИЗИКА ПУСТОТЫ", motif: "singularity", archPool: [6, 9, 11, 13] },
    { w: "Отражение", g: "n", gen: "отражения", ins: "отражением", domain: "КОГНИТИВНАЯ ОПТИКА", motif: "prism", archPool: [2, 7, 10, 13] },
    { w: "Пространство", g: "n", gen: "пространства", ins: "пространством", domain: "ФИЗИКА БЫТИЯ", motif: "hypercube", archPool: [4, 6, 10, 14] },
    { w: "Восприятие", g: "n", gen: "восприятия", ins: "восприятием", domain: "КОГНИТИВНАЯ ОПТИКА", motif: "prism", archPool: [2, 5, 7, 13] },
    { w: "Равновесие", g: "n", gen: "равновесия", ins: "равновесием", domain: "ЭСТЕТИКА ПОРЯДКА", motif: "mandala", archPool: [0, 11, 13, 14] },
    { w: "Озарение", g: "n", gen: "озарения", ins: "озарением", domain: "ФЕНОМЕНОЛОГИЯ", motif: "triangle", archPool: [0, 7, 12, 15] },
    { w: "Сомнение", g: "n", gen: "сомнения", ins: "сомнением", domain: "ЭПИСТЕМОЛОГИЯ", motif: "lemniscate", archPool: [2, 7, 10, 14] },
    { w: "Единство", g: "n", gen: "единства", ins: "единством", domain: "ОНТОЛОГИЯ", motif: "mandala", archPool: [0, 5, 11, 13] },
    { w: "Знание", g: "n", gen: "знания", ins: "знанием", domain: "ЭПИСТЕМОЛОГИЯ", motif: "astrolabe", archPool: [0, 1, 5, 15] },
    { w: "Становление", g: "n", gen: "становления", ins: "становлением", domain: "СТАНОВЛЕНИЕ", motif: "lemniscate", archPool: [3, 8, 11, 14] },
    { w: "Созерцание", g: "n", gen: "созерцания", ins: "созерцанием", domain: "ЭТИКА СОЗЕРЦАНИЯ", motif: "mandala", archPool: [0, 6, 11, 13] },
    { w: "Прозрение", g: "n", gen: "прозрения", ins: "прозрением", domain: "ЭПИСТЕМОЛОГИЯ", motif: "prism", archPool: [0, 7, 12, 15] }
];

const authP = [
    "Странник", "Системный", "Цифровой", "Квантовый", "Забытый", "Абсолютный",
    "Анонимный", "Последний", "Нейронный", "Отрешённый", "Истинный", "Слепой",
    "Искусственный", "Фрактальный", "Эфирный", "Безымянный", "Теневой", "Вечный",
    "Нулевой", "Парадоксальный", "Метафизический", "Глубинный", "Автономный", "Хроно",
    "Созерцающий", "Безмолвный", "Незримый", "Предельный", "Кристальный", "Трансцендентный"
];
const authS = [
    "Мыслитель", "Архитектор", "Наблюдатель", "Экзистенциалист", "Алгоритм", "Демиург",
    "Созерцатель", "Стоик", "Нигилист", "Механизм", "Создатель", "Пророк",
    "Изгой", "Синтетик", "Монах", "Код", "Фрагмент", "Призрак",
    "Катализатор", "Узел", "Оракул", "Аналитик", "Хранитель", "Контур",
    "Летописец", "Геометр", "Философ", "Искатель", "Резонатор", "Свидетель"
];

const archetypes = [
    { name: "САКРАЛЬНАЯ ГЕОМЕТРИЯ", desc: "Концентрические резонансные орбиты и многоугольные проекции порядка, удерживающие равновесие вокруг центра смысловой сингулярности." },
    { name: "ЦИФРОВОЙ МОНОЛИТ", desc: "Строгие вертикальные и горизонтальные пласты структурной памяти, символизирующие незыблемость базовых аксиом посреди потока перемен." },
    { name: "КВАНТОВАЯ ИНТЕРФЕРЕНЦИЯ", desc: "Наложение волновых фронтов вероятности, где пересечение противоположных импульсов рождает новую картину реальности." },
    { name: "ФРАКТАЛЬНЫЕ ОРБИТЫ", desc: "Самоподобные спиральные траектории, в которых каждый малый фрагмент повторяет архитектуру целого на новом витке осознания." },
    { name: "БРУТАЛИСТСКАЯ МАТРИЦА", desc: "Монументальная координатная сетка с жёсткими диагональными сечениями, отсекающими всё случайное и наносно-декоративное." },
    { name: "НЕЙРОННОЕ СОЗВЕЗДИЕ", desc: "Граф смысловых узлов и световых синапсов, визуализирующий мгновенное рождение связей между удалёнными идеями." },
    { name: "ГОРИЗОНТ ПУСТОТЫ", desc: "Светило абстрактного абсолюта над перспективной плоскостью бесконечности, где растворяются привычные масштабы времени." },
    { name: "ПРИЗМА ЭНТРОПИИ", desc: "Кристаллические грани преломления, расщепляющие единый луч восприятия на спектр независимых философских проекций." },
    { name: "ХРОНО-СПИРАЛЬ", desc: "Непрерывное вращение временных циклов, стягивающих разрозненные мгновения опыта в единую точку настоящего." },
    { name: "АКУСТИЧЕСКАЯ РЕШЁТКА", desc: "Радиальные лучи стоячих волн, отражающие внутреннюю вибрацию смысла в безвоздушном пространстве тишины." },
    { name: "ГИПЕРКУБ СОЗНАНИЯ", desc: "Многомерная проекция внутренних граней восприятия, демонстрирующая, как изменение угла зрения меняет всю конструкцию." },
    { name: "ЗОЛОТОЕ СЕЧЕНИЕ", desc: "Гармоническая прогрессия дуг и пропорций, связывающая математическую строгость с естественным ростом живой мысли." },
    { name: "ГОРИЗОНТ СОБЫТИЙ", desc: "Гравитационный вихрь аккреции вокруг тёмного ядра, где линейное время сворачивается в чистую плотность смысла." },
    { name: "КИБЕРНЕТИЧЕСКАЯ МАНДАЛА", desc: "Радиальная симметрия лепестков и геометрических узлов, объединяющая логическую точность с медитативным покоем." },
    { name: "МАГНИТНЫЕ ЛИНИИ ПОЛЯ", desc: "Дипольные силовые дуги напряжения, связывающие противоположные полюса тезиса и антитезиса в единое поле." },
    { name: "АСТРОЛЯБИЯ ВЕЧНОСТИ", desc: "Небесные меридианы, градуированные дуги и координатные кольца, измеряющие движение мысли сквозь эпохи." }
];

const blnd = ['screen', 'overlay', 'lighten', 'hard-light', 'difference', 'exclusion', 'color-dodge', 'luminosity'];

const drawCentralSigil = (ctx, cx, cy, size, motif, ac, tx) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = ac;
    ctx.fillStyle = ac;
    ctx.shadowColor = ac;
    ctx.shadowBlur = 18;

    if (motif === 'mandala') {
        for (let k = 0; k < 12; k++) {
            ctx.save();
            ctx.rotate((k * Math.PI) / 6);
            ctx.beginPath();
            ctx.ellipse(0, -size * 0.45, size * 0.14, size * 0.42, 0, 0, Math.PI * 2);
            ctx.globalAlpha = 0.34;
            ctx.lineWidth = 1.6;
            ctx.stroke();
            ctx.restore();
        }
        ctx.beginPath();
        ctx.arc(0, 0, size * 0.16, 0, Math.PI * 2);
        ctx.globalAlpha = 0.85;
        ctx.fill();
    } else if (motif === 'lemniscate') {
        ctx.beginPath();
        for (let i = 0; i <= 180; i++) {
            const t = (i / 180) * Math.PI * 2;
            const denom = 1 + Math.sin(t) * Math.sin(t);
            const x = (size * 0.95 * Math.cos(t)) / denom;
            const y = (size * 0.95 * Math.sin(t) * Math.cos(t)) / denom;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.globalAlpha = 0.72;
        ctx.lineWidth = 2.6;
        ctx.stroke();
    } else if (motif === 'astrolabe') {
        [0.45, 0.72, 0.96].forEach((m, idx) => {
            ctx.beginPath();
            ctx.arc(0, 0, size * m, 0, Math.PI * 2);
            ctx.globalAlpha = 0.52 - idx * 0.1;
            ctx.lineWidth = idx === 1 ? 2.4 : 1.4;
            ctx.stroke();
        });
        for (let t = 0; t < 24; t++) {
            const a = (t / 24) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(Math.cos(a) * size * 0.66, Math.sin(a) * size * 0.66);
            ctx.lineTo(Math.cos(a) * size * 0.78, Math.sin(a) * size * 0.78);
            ctx.globalAlpha = 0.65;
            ctx.lineWidth = 1.5;
            ctx.stroke();
        }
    } else if (motif === 'hypercube') {
        const s1 = size * 0.52;
        const s2 = size * 0.86;
        const off = size * 0.18;
        const sq1 = [[-s1, -s1], [s1, -s1], [s1, s1], [-s1, s1]];
        const sq2 = [[-s2 + off, -s2 - off], [s2 + off, -s2 - off], [s2 + off, s2 - off], [-s2 + off, s2 - off]];
        ctx.globalAlpha = 0.62;
        ctx.lineWidth = 1.8;
        ctx.strokeRect(-s1, -s1, s1 * 2, s1 * 2);
        ctx.strokeRect(-s2 + off, -s2 - off, s2 * 2, s2 * 2);
        for (let i = 0; i < 4; i++) {
            ctx.beginPath();
            ctx.moveTo(sq1[i][0], sq1[i][1]);
            ctx.lineTo(sq2[i][0], sq2[i][1]);
            ctx.stroke();
        }
    } else if (motif === 'singularity') {
        const g = ctx.createRadialGradient(0, 0, size * 0.18, 0, 0, size * 1.1);
        g.addColorStop(0, '#000000');
        g.addColorStop(0.35, ac);
        g.addColorStop(1, 'transparent');
        ctx.fillStyle = g;
        ctx.globalAlpha = 0.85;
        ctx.beginPath();
        ctx.arc(0, 0, size * 1.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#030305';
        ctx.globalAlpha = 0.96;
        ctx.beginPath();
        ctx.arc(0, 0, size * 0.34, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = tx;
        ctx.globalAlpha = 0.75;
        ctx.lineWidth = 2;
        ctx.stroke();
    } else if (motif === 'prism') {
        for (let k = 0; k < 3; k++) {
            ctx.save();
            ctx.rotate(k * 0.42);
            const r = size * (0.55 + k * 0.2);
            ctx.beginPath();
            for (let p = 0; p < 3; p++) {
                const a = (p * Math.PI * 2) / 3 - Math.PI / 2;
                const px = Math.cos(a) * r;
                const py = Math.sin(a) * r;
                if (p === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.globalAlpha = 0.56 - k * 0.12;
            ctx.lineWidth = 2;
            ctx.stroke();
            ctx.restore();
        }
    } else if (motif === 'neural') {
        const ringPts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ringPts.push([Math.cos(a) * size * 0.75, Math.sin(a) * size * 0.75]);
        }
        ctx.globalAlpha = 0.45;
        ctx.lineWidth = 1.4;
        ringPts.forEach(p => {
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(p[0], p[1]);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(p[0], p[1], 5, 0, Math.PI * 2);
            ctx.fill();
        });
        ctx.globalAlpha = 0.9;
        ctx.beginPath();
        ctx.arc(0, 0, 9, 0, Math.PI * 2);
        ctx.fill();
    } else {
        for (let k = 0; k < 2; k++) {
            const dir = k === 0 ? 1 : -1;
            const r = size * 0.78;
            ctx.beginPath();
            for (let p = 0; p < 3; p++) {
                const a = (p * Math.PI * 2) / 3 - (Math.PI / 2) * dir;
                const px = Math.cos(a) * r;
                const py = Math.sin(a) * r;
                if (p === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.globalAlpha = 0.62;
            ctx.lineWidth = 2.2;
            ctx.stroke();
        }
    }
    ctx.restore();
};

const renderProceduralArt = (canvas, data) => {
    if (!canvas) return;
    const w = canvas.width;
    const h = canvas.height;
    const ctx = canvas.getContext('2d');
    setSeed(data.id + '::ART');

    ctx.clearRect(0, 0, w, h);

    const grad = ctx.createRadialGradient(
        w * (0.28 + rand() * 0.44), h * (0.28 + rand() * 0.44), w * 0.04,
        w * 0.5, h * 0.5, Math.max(w, h) * 0.92
    );
    grad.addColorStop(0, data.imgMix);
    grad.addColorStop(0.54, data.bg);
    grad.addColorStop(1, data.dark ? '#020204' : '#e4e7ec');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    for (let i = 0; i < 115; i++) {
        const dx = rand() * w;
        const dy = rand() * h;
        const dr = 0.6 + rand() * 2.2;
        ctx.beginPath();
        ctx.arc(dx, dy, dr, 0, Math.PI * 2);
        ctx.fillStyle = i % 3 === 0 ? data.ac : data.tx;
        ctx.globalAlpha = 0.06 + rand() * 0.18;
        ctx.fill();
    }

    const arch = data.archIdx;
    const cx = w * (0.42 + rand() * 0.16);
    const cy = h * (0.4 + rand() * 0.16);

    ctx.shadowColor = data.ac;
    ctx.shadowBlur = data.dark ? 14 : 4;

    if (arch === 0) {
        const rings = rInt(7, 15);
        for (let i = 0; i < rings; i++) {
            const rad = (w * 0.06) + (i * w * 0.038);
            ctx.beginPath();
            ctx.arc(cx, cy, rad, 0, Math.PI * 2);
            ctx.strokeStyle = i % 2 === 0 ? data.ac : data.tx;
            ctx.globalAlpha = 0.14 + rand() * 0.34;
            ctx.lineWidth = 1 + rand() * 2.6;
            ctx.stroke();

            const pts = rInt(3, 9);
            ctx.beginPath();
            for (let p = 0; p <= pts; p++) {
                const ang = (p / pts) * Math.PI * 2 + (i * 0.28);
                const px = cx + Math.cos(ang) * rad;
                const py = cy + Math.sin(ang) * rad;
                if (p === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.stroke();
        }
    } else if (arch === 1) {
        const blocks = rInt(10, 20);
        for (let i = 0; i < blocks; i++) {
            const bw = w * (0.1 + rand() * 0.46);
            const bh = h * (0.14 + rand() * 0.56);
            const bx = (w - bw) * rand();
            const by = (h - bh) * rand();
            ctx.fillStyle = i % 3 === 0 ? data.ac : (i % 2 === 0 ? data.imgMix : data.tx);
            ctx.globalAlpha = 0.08 + rand() * 0.26;
            ctx.fillRect(bx, by, bw, bh);
            ctx.strokeStyle = data.ac;
            ctx.globalAlpha = 0.36;
            ctx.lineWidth = 1.5;
            ctx.strokeRect(bx, by, bw, bh);
        }
    } else if (arch === 2) {
        const lines = rInt(32, 60);
        const freq = 0.005 + rand() * 0.015;
        const amp = 25 + rand() * 80;
        for (let i = 0; i < lines; i++) {
            const yBase = (h / lines) * i;
            ctx.beginPath();
            for (let x = 0; x <= w; x += 10) {
                const y = yBase + Math.sin(x * freq + i * 0.34) * amp * Math.cos(i * 0.14);
                if (x === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.strokeStyle = i % 4 === 0 ? data.ac : data.tx;
            ctx.globalAlpha = 0.15 + (i / lines) * 0.28;
            ctx.lineWidth = 1.2 + rand() * 2;
            ctx.stroke();
        }
    } else if (arch === 3) {
        const count = rInt(50, 100);
        for (let i = 0; i < count; i++) {
            const t = i / count;
            const angle = t * Math.PI * 11;
            const dist = t * Math.min(w, h) * 0.46;
            const x = cx + Math.cos(angle) * dist;
            const y = cy + Math.sin(angle) * dist;
            const r = 4 + t * 54 * rand();
            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.strokeStyle = i % 3 === 0 ? data.ac : data.tx;
            ctx.globalAlpha = 0.18 + rand() * 0.34;
            ctx.lineWidth = 1.4;
            ctx.stroke();
        }
    } else if (arch === 4) {
        const cols = rInt(6, 11);
        const rows = rInt(7, 13);
        const cw = w / cols;
        const ch = h / rows;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                if (rand() > 0.35) {
                    ctx.fillStyle = rand() > 0.72 ? data.ac : data.tx;
                    ctx.globalAlpha = 0.06 + rand() * 0.24;
                    ctx.fillRect(c * cw + 4, r * ch + 4, cw - 8, ch - 8);
                }
                if (rand() > 0.58) {
                    ctx.beginPath();
                    ctx.moveTo(c * cw, r * ch);
                    ctx.lineTo((c + 1) * cw, (r + 1) * ch);
                    ctx.strokeStyle = data.ac;
                    ctx.globalAlpha = 0.26;
                    ctx.lineWidth = 1.5;
                    ctx.stroke();
                }
            }
        }
    } else if (arch === 5) {
        const nodes = Array.from({ length: rInt(28, 46) }, () => ({
            x: w * (0.08 + rand() * 0.84),
            y: h * (0.08 + rand() * 0.84),
            r: 2 + rand() * 6
        }));
        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                const dx = nodes[i].x - nodes[j].x;
                const dy = nodes[i].y - nodes[j].y;
                const d = Math.hypot(dx, dy);
                if (d < w * 0.28) {
                    ctx.beginPath();
                    ctx.moveTo(nodes[i].x, nodes[i].y);
                    ctx.lineTo(nodes[j].x, nodes[j].y);
                    ctx.strokeStyle = d < w * 0.14 ? data.ac : data.tx;
                    ctx.globalAlpha = (1 - d / (w * 0.28)) * 0.46;
                    ctx.lineWidth = 1.3;
                    ctx.stroke();
                }
            }
            ctx.beginPath();
            ctx.arc(nodes[i].x, nodes[i].y, nodes[i].r, 0, Math.PI * 2);
            ctx.fillStyle = i % 3 === 0 ? data.ac : data.tx;
            ctx.globalAlpha = 0.78;
            ctx.fill();
        }
    } else if (arch === 6) {
        const sunR = w * (0.18 + rand() * 0.16);
        const sunGrad = ctx.createRadialGradient(cx, cy * 0.85, 5, cx, cy * 0.85, sunR * 1.45);
        sunGrad.addColorStop(0, data.ac);
        sunGrad.addColorStop(0.6, data.imgMix);
        sunGrad.addColorStop(1, 'transparent');
        ctx.fillStyle = sunGrad;
        ctx.globalAlpha = 0.88;
        ctx.beginPath();
        ctx.arc(cx, cy * 0.85, sunR * 1.45, 0, Math.PI * 2);
        ctx.fill();

        const horizonY = h * (0.52 + rand() * 0.18);
        ctx.fillStyle = data.dark ? 'rgba(0,0,0,0.68)' : 'rgba(255,255,255,0.58)';
        ctx.fillRect(0, horizonY, w, h - horizonY);
        for (let i = 0; i < 18; i++) {
            const y = horizonY + Math.pow(i / 18, 1.7) * (h - horizonY);
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(w, y);
            ctx.strokeStyle = data.ac;
            ctx.globalAlpha = 0.36 - (i / 55);
            ctx.lineWidth = 1.5;
            ctx.stroke();
        }
    } else if (arch === 7) {
        const shards = rInt(18, 34);
        for (let i = 0; i < shards; i++) {
            ctx.beginPath();
            const x1 = w * rand(), y1 = h * rand();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x1 + (rand() - 0.5) * w * 0.62, y1 + (rand() - 0.5) * h * 0.62);
            ctx.lineTo(x1 + (rand() - 0.5) * w * 0.62, y1 + (rand() - 0.5) * h * 0.62);
            ctx.closePath();
            ctx.fillStyle = i % 3 === 0 ? data.ac : data.imgMix;
            ctx.globalAlpha = 0.12 + rand() * 0.25;
            ctx.fill();
            ctx.strokeStyle = data.tx;
            ctx.globalAlpha = 0.22;
            ctx.lineWidth = 1;
            ctx.stroke();
        }
    } else if (arch === 8) {
        const turns = rInt(6, 12);
        const steps = 300;
        ctx.beginPath();
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const ang = t * Math.PI * 2 * turns;
            const r = t * Math.min(w, h) * 0.48;
            const px = cx + Math.cos(ang) * r;
            const py = cy + Math.sin(ang) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = data.ac;
        ctx.globalAlpha = 0.58;
        ctx.lineWidth = 2.4;
        ctx.stroke();
    } else if (arch === 9) {
        const rays = rInt(28, 60);
        for (let i = 0; i < rays; i++) {
            const ang = (i / rays) * Math.PI * 2;
            const len = Math.max(w, h) * (0.25 + rand() * 0.45);
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + Math.cos(ang) * len, cy + Math.sin(ang) * len);
            ctx.strokeStyle = i % 3 === 0 ? data.ac : data.tx;
            ctx.globalAlpha = 0.15 + rand() * 0.3;
            ctx.lineWidth = 1 + rand() * 2.4;
            ctx.stroke();
        }
    } else if (arch === 10) {
        const layers = rInt(5, 8);
        for (let l = 0; l < layers; l++) {
            const size = w * (0.12 + l * 0.08);
            const rot = (l * 0.22) + rand() * 0.3;
            const pts = [];
            for (let k = 0; k < 4; k++) {
                const a = rot + (k * Math.PI) / 2;
                pts.push({ x: cx + Math.cos(a) * size, y: cy + Math.sin(a) * size });
            }
            ctx.beginPath();
            pts.forEach((p, idx) => idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
            ctx.closePath();
            ctx.strokeStyle = l % 2 === 0 ? data.ac : data.tx;
            ctx.globalAlpha = 0.28 + rand() * 0.25;
            ctx.lineWidth = 1.8;
            ctx.stroke();
        }
    } else if (arch === 11) {
        const arcs = rInt(14, 24);
        let r = w * 0.05;
        let ang = rand() * Math.PI * 2;
        for (let i = 0; i < arcs; i++) {
            ctx.beginPath();
            ctx.arc(cx, cy, r, ang, ang + Math.PI * 0.65);
            ctx.strokeStyle = i % 2 === 0 ? data.ac : data.tx;
            ctx.globalAlpha = 0.22 + rand() * 0.35;
            ctx.lineWidth = 1.5 + (i * 0.15);
            ctx.stroke();
            r *= 1.13;
            ang += Math.PI * 0.5;
        }
    } else if (arch === 12) {
        const rings = rInt(14, 24);
        for (let i = 0; i < rings; i++) {
            const rx = w * (0.08 + i * 0.022);
            const ry = rx * (0.32 + rand() * 0.18);
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(-0.35 + i * 0.03);
            ctx.beginPath();
            ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
            ctx.strokeStyle = i % 3 === 0 ? data.ac : data.tx;
            ctx.globalAlpha = 0.2 + rand() * 0.3;
            ctx.lineWidth = 1.5;
            ctx.stroke();
            ctx.restore();
        }
    } else if (arch === 13) {
        const petals = rInt(12, 24);
        const layers = rInt(4, 7);
        for (let l = 1; l <= layers; l++) {
            const rad = (w * 0.08) * l;
            for (let p = 0; p < petals; p++) {
                const a = (p / petals) * Math.PI * 2 + (l * 0.15);
                const px = cx + Math.cos(a) * rad;
                const py = cy + Math.sin(a) * rad;
                ctx.beginPath();
                ctx.arc(px, py, rad * 0.28, 0, Math.PI * 2);
                ctx.strokeStyle = l % 2 === 0 ? data.ac : data.tx;
                ctx.globalAlpha = 0.18 + rand() * 0.24;
                ctx.lineWidth = 1.3;
                ctx.stroke();
            }
        }
    } else if (arch === 14) {
        const curves = rInt(24, 42);
        for (let i = 0; i < curves; i++) {
            const spread = (i - curves / 2) * (w * 0.038);
            ctx.beginPath();
            ctx.moveTo(cx, cy - h * 0.28);
            ctx.bezierCurveTo(cx + spread * 2.2, cy - h * 0.15, cx + spread * 2.2, cy + h * 0.15, cx, cy + h * 0.28);
            ctx.strokeStyle = i % 3 === 0 ? data.ac : data.tx;
            ctx.globalAlpha = 0.2 + rand() * 0.28;
            ctx.lineWidth = 1.4;
            ctx.stroke();
        }
    } else {
        for (let i = 1; i <= 6; i++) {
            const rad = w * (0.07 * i);
            ctx.beginPath();
            ctx.arc(cx, cy, rad, 0, Math.PI * 2);
            ctx.strokeStyle = i % 2 === 0 ? data.ac : data.tx;
            ctx.globalAlpha = 0.28;
            ctx.lineWidth = 1.6;
            ctx.stroke();
        }
        for (let d = 0; d < 36; d++) {
            const a = (d / 36) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * w * 0.14, cy + Math.sin(a) * w * 0.14);
            ctx.lineTo(cx + Math.cos(a) * w * 0.44, cy + Math.sin(a) * w * 0.44);
            ctx.strokeStyle = d % 3 === 0 ? data.ac : data.tx;
            ctx.globalAlpha = 0.22;
            ctx.lineWidth = 1.2;
            ctx.stroke();
        }
    }

    drawCentralSigil(ctx, cx, cy, Math.min(w, h) * 0.19, data.motif, data.ac, data.tx);

    ctx.shadowBlur = 0;
    ctx.globalCompositeOperation = data.mix;
    const overlayGrad = ctx.createLinearGradient(0, 0, w, h);
    overlayGrad.addColorStop(0, data.ac);
    overlayGrad.addColorStop(1, data.imgMix);
    ctx.fillStyle = overlayGrad;
    ctx.globalAlpha = 0.2;
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'source-over';

    ctx.strokeStyle = data.ac;
    ctx.globalAlpha = 0.36;
    ctx.lineWidth = 2;
    ctx.strokeRect(24, 24, w - 48, h - 48);

    ctx.globalAlpha = 0.7;
    ctx.fillStyle = data.tx;
    ctx.font = '600 15px monospace';
    ctx.fillText(`⟁ AEON CORE • #${data.id.toUpperCase()} • ${data.subjectWord.toUpperCase()}`, 42, 54);
    ctx.font = '400 13px monospace';
    ctx.fillText(`SIG:${data.sig.slice(0, 18)} • ${data.archetype}`, 42, 76);
    ctx.restore();
};

const getPhilosophyContext = (domain, subject, id = '') => {
    if (aeonCoreLanguage() === 'uk') {
        const topic=String(subject||'ця тема');
        const label=String(domain||'').toLocaleUpperCase('uk');
        const profiles=[
            {keys:['ЕПІСТЕМОЛОГІЯ','ГНОСЕОЛОГІЯ','ТЕОРІЯ ПІЗНАННЯ'],name:'Теорія пізнання',core:'Епістемологія досліджує, що можна вважати знанням, які підстави підтримують переконання та де проходять межі достовірності.',tension:'Потреба в обґрунтованому висновку співіснує з тим, що спостереження залежить від методу, мови й доступних свідчень.',example:'Під час перевірки повідомлення важливо з’ясувати походження джерела, метод отримання даних і наявність незалежного підтвердження.',question:'Які свідчення могли б спростувати початкове переконання?',limit:'Жоден окремий метод не гарантує повного знання; висновок має відповідати якості доступних даних.'},
            {keys:['ЕКЗИСТЕНЦІАЛІЗМ'],name:'Свобода та відповідальність',core:'Екзистенційна перспектива розглядає людське життя через вибір, скінченність, відповідальність і пошук значення в конкретних обставинах.',tension:'Людина не обирає всіх умов свого існування, проте відповідає за багато рішень і власне ставлення до обмежень.',example:'Вибір професії залежить і від особистих цінностей, і від доступних ресурсів, обставин та наслідків для інших людей.',question:'Які умови звужують вибір і за які рішення людина все ж може відповідати?',limit:'Філософська модель не описує повністю досвід кожної людини та не скасовує впливу обставин.'},
            {keys:['ОНТОЛОГІЯ'],name:'Питання буття',core:'Онтологія досліджує, що означає існувати, які види сущого ми розрізняємо та як співвідносяться об’єкт, властивість, подія й відношення.',tension:'Речі здаються самостійними, однак їхні властивості часто залежать від зв’язків, середовища й умов.',example:'Цифровий файл існує як дані, але його доступність і значення залежать від формату, програмного середовища та контексту використання.',question:'Які властивості належать самому об’єкту, а які виникають через його зв’язки з іншими?',limit:'Онтологічна схема є способом осмислення, а не вичерпним описом реальності.'},
            {keys:['ФЕНОМЕНОЛОГІЯ'],name:'Досвід від першої особи',core:'Феноменологія описує, як явища дані в переживанні: як спрямована увага, як предмет набуває значення та як досвід пов’язаний із тілом і ситуацією.',tension:'Один об’єкт може переживатися по-різному залежно від пам’яті, очікувань і контексту, хоча це не скасовує спільного світу.',example:'Той самий звук може сприйматися як сигнал, перешкода або музика залежно від ситуації та уваги слухача.',question:'Які частини досвіду можна описати без припущень про його причини?',limit:'Суб’єктивний опис важливий, але сам по собі не підтверджує зовнішні фактичні твердження.'},
            {keys:['ТЕМПОРАЛЬНІСТЬ','ФІЛОСОФІЯ ЧАСУ'],name:'Час і зміна',core:'Філософія часу розглядає послідовність, тривалість, пам’ять, очікування та способи присутності минулого й майбутнього в теперішньому досвіді.',tension:'Фізичне вимірювання часу й суб’єктивне переживання тривалості пов’язані, але не тотожні.',example:'Хвилина очікування може відчуватися довшою за хвилину зосередженої роботи, хоча годинник фіксує однаковий інтервал.',question:'Як відрізнити виміряний час від пережитої тривалості?',limit:'Опис суб’єктивного часу не замінює фізичних вимірювань.'},
            {keys:['МЕТАФІЗИКА'],name:'Підстави реальності',core:'Метафізика ставить питання про загальні підстави реальності: причинність, можливість, необхідність, тотожність і природу існування.',tension:'Прагнення знайти єдину основу світу стикається з різноманіттям явищ та обмеженістю способів їх опису.',example:'Причинне пояснення події має враховувати умови, механізми й альтернативні чинники, а не лише послідовність у часі.',question:'Які припущення потрібні, щоб перейти від спостереження до причинного висновку?',limit:'Метафізичні моделі можуть бути предметом обґрунтованої дискусії й не завжди мають емпіричну перевірку.'}
        ];
        const frame=profiles.find(item=>item.keys.some(key=>label.includes(key)))||{
            name:'Інтерпретаційна рамка',
            core:'Тему доцільно розглядати як систему понять, досвіду й рішень. Для ясного міркування відокремлюйте спостережувані обставини від пояснень та оцінок.',
            tension:'Основна напруга виникає між прагненням знайти загальний принцип і потребою враховувати конкретні умови.',
            example:'Застосуйте ідею до конкретної ситуації, опишіть вихідні умови та порівняйте кілька можливих пояснень.',
            question:'Які дані або обставини могли б змінити висновок?',
            limit:'Загальна рамка не охоплює всіх деталей конкретної ситуації.'
        };
        const seed=Math.abs(hashStr(String(id)+'|'+domain+'|'+subject));
        const angles=[
            'Поняття «'+topic+'» стає зрозумілішим, якщо спочатку визначити його межі, а потім розглянути різні пояснення.',
            'Під час аналізу теми «'+topic+'» важливо поєднати загальний принцип із конкретними умовами його прояву.',
            'Розгляд «'+topic+'» потребує відокремлення того, що безпосередньо спостерігається, від того, що ми припускаємо.'
        ];
        return {
            name:frame.name,
            core:frame.core,
            tension:frame.tension,
            example:frame.example,
            question:frame.question,
            limit:frame.limit,
            angle:angles[seed%angles.length],
            visual:'Візуальна композиція є пояснювальною метафорою зв’язків між поняттями, а не документальним доказом чи точною схемою.'
        };
    }
    const frames = [
        { match: 'ЭПИСТЕМОЛОГИЯ', name: 'Теория познания', core: 'Эпистемология исследует, что можно считать знанием, какие основания поддерживают убеждение и где проходят границы достоверности.', tension: 'Главное напряжение возникает между потребностью в обоснованном выводе и признанием того, что любое наблюдение зависит от метода, языка и доступных свидетельств.', example: 'В повседневной жизни это проявляется, когда первое впечатление о событии сравнивают с документами, независимыми свидетельствами и альтернативными объяснениями.', question: 'Какие основания заставили бы пересмотреть первоначальное убеждение?', limit: 'Сомнение полезно как метод проверки, но само по себе не доказывает, что все версии одинаково обоснованы.' },
        { match: 'ЭКЗИСТЕНЦИАЛИЗМ', name: 'Свобода и ответственность', core: 'Экзистенциальная перспектива рассматривает человеческую жизнь через выбор, конечность, ответственность и поиск значения в конкретных обстоятельствах.', tension: 'Человек не выбирает все условия своего существования, но отвечает за многие решения и за то, как он относится к заданным ограничениям.', example: 'Выбор профессии, отношение к обещанию или решение признать ошибку показывают, что свобода связана не только с возможностями, но и с последствиями.', question: 'Какой выбор остаётся доступным в данных обстоятельствах и за что придётся отвечать?', limit: 'Свободу нельзя сводить к отсутствию ограничений: социальные условия, здоровье и материальные ресурсы реально влияют на набор доступных решений.' },
        { match: 'ОНТОЛОГИЯ ПРЕДЕЛА', name: 'Конечность и пределы существования', core: 'Онтология предела обращает внимание на конечность, уязвимость и ситуации, в которых привычные способы описания существования перестают работать.', tension: 'Предел одновременно ограничивает действие и делает выбор значимым: конечное время заставляет различать важное и второстепенное.', example: 'Осознание ограниченности времени может изменить приоритеты, отношение к близким и готовность откладывать важные решения.', question: 'Что становится действительно значимым, когда ресурс времени нельзя считать бесконечным?', limit: 'Размышление о конечности не даёт готовых ответов о природе смерти или загробном существовании; эти вопросы требуют отдельного философского и мировоззренческого рассмотрения.' },
        { match: 'ОНТОЛОГИЯ', name: 'Вопрос о бытии', core: 'Онтология исследует, что значит существовать, какие виды сущего мы различаем и как соотносятся объект, свойство, событие и отношение.', tension: 'Обыденное мышление воспринимает вещи как самостоятельные предметы, тогда как системный взгляд показывает, насколько их свойства зависят от связей и условий.', example: 'Цифровой файл существует как данные, но его доступность зависит от носителя, формата, программы и инфраструктуры.', question: 'Что именно продолжает существовать, когда меняется форма, носитель или отношение к объекту?', limit: 'Онтологическая модель помогает прояснять понятия, но не заменяет эмпирическую проверку утверждений о физическом мире.' },
        { match: 'ФЕНОМЕНОЛОГИЯ', name: 'Опыт от первого лица', core: 'Феноменология описывает, как явления даны в переживании: как направлено внимание, как предмет приобретает значение и как опыт связан с телом и ситуацией.', tension: 'Один и тот же объект может переживаться по-разному в зависимости от памяти, ожиданий, настроения и контекста, хотя эти различия не отменяют существования общего мира.', example: 'Знакомая улица воспринимается иначе в спешке, во время прогулки или после долгого отсутствия: меняется не только оценка, но и структура внимания.', question: 'Какие детали опыта обычно остаются незамеченными, пока внимание занято привычной целью?', limit: 'Описание личного переживания важно, но не следует автоматически принимать его за универсальное объяснение для всех людей.' },
        { match: 'ТЕМПОРАЛЬНОСТЬ', name: 'Время и изменение', core: 'Философия времени рассматривает последовательность, длительность, память, ожидание и способы, которыми прошлое и будущее присутствуют в настоящем опыте.', tension: 'Физическое измерение времени и субъективное переживание длительности связаны, но не тождественны: минута на часах и минута ожидания могут ощущаться неодинаково.', example: 'Воспоминание о событии каждый раз восстанавливается из настоящего и может менять акценты, не превращая прошлое событие в произвольную выдумку.', question: 'Что в вашем отношении к прошлому основано на фактах, а что — на нынешней интерпретации?', limit: 'Психологическое переживание времени нельзя напрямую использовать как доказательство физических теорий времени.' },
        { match: 'ДИНАМИКА ХАОСА', name: 'Сложность, случайность и порядок', core: 'Исследование сложных систем показывает, как простые правила взаимодействия могут порождать сложное поведение, чувствительное к начальным условиям.', tension: 'Внешняя нерегулярность не всегда означает отсутствие структуры, но обнаружение закономерности не гарантирует точного долгосрочного прогноза.', example: 'Погодные процессы, транспортные потоки и распространение информации зависят от множества взаимодействующих факторов.', question: 'Какие связи могли породить наблюдаемый результат и какие данные позволили бы проверить эту модель?', limit: 'Хаос в математике имеет точное значение и не является синонимом бытового беспорядка или полной случайности.' },
        { match: 'КИБЕРНЕТИКА', name: 'Обратная связь и управление', core: 'Кибернетика изучает управление, коммуникацию и обратную связь в технических, биологических и социальных системах.', tension: 'Система должна сохранять устойчивость, но чрезмерно жёсткий контроль мешает адаптации к новым условиям.', example: 'Термостат измеряет отклонение температуры и корректирует работу нагревателя; человеческие институты также используют сигналы обратной связи, хотя их цели и последствия сложнее.', question: 'Какая обратная связь помогает системе исправлять ошибки, а какая усиливает их?', limit: 'Сходство между технической системой и обществом не означает, что людей можно полностью описать как механизмы.' },
        { match: 'КОГНИТИВНАЯ ОПТИКА', name: 'Восприятие и интерпретация', core: 'Эта рамка рассматривает, как внимание, ожидания, память и язык влияют на то, что человек замечает и как объясняет увиденное.', tension: 'Интерпретации необходимы для понимания, но они способны усиливать предубеждения и заставлять принимать знакомую версию за единственно возможную.', example: 'При чтении короткого сообщения без интонации адресат может принять нейтральную фразу за резкую, опираясь на собственное ожидание.', question: 'Какая другая интерпретация согласуется с теми же наблюдаемыми фактами?', limit: 'Влияние восприятия не означает, что реальность полностью создаётся сознанием.' },
        { match: 'КОСМОЛОГИЯ СМЫСЛА', name: 'Масштаб и место человека', core: 'В рамках этого проекта космология смысла — метафорическая перспектива, которая сопоставляет личный опыт с большими временными и пространственными масштабами.', tension: 'Большой масштаб помогает увидеть ограниченность отдельного события, но может скрыть ценность конкретной человеческой жизни.', example: 'Смена поколений показывает историческую изменчивость норм, однако не отменяет ответственности за решения, принимаемые сегодня.', question: 'Как изменить масштаб рассмотрения, не потеряв конкретные человеческие обстоятельства?', limit: 'Название обозначает интерпретационную тему проекта, а не общепринятую самостоятельную научную дисциплину.' },
        { match: 'МЕТАФИЗИКА ПУСТОТЫ', name: 'Отсутствие и возможность', core: 'Философское рассмотрение пустоты различает физический вакуум, отсутствие предмета, паузу и идею ничто; эти значения нельзя без пояснения смешивать.', tension: 'Отсутствие может восприниматься как лишённость, но иногда оно создаёт пространство для нового действия или переосмысления.', example: 'Пустая страница не содержит готового текста, но задаёт условия, в которых текст может быть создан.', question: 'О каком именно отсутствии идёт речь: физическом, логическом, социальном или переживаемом?', limit: 'Философская метафора пустоты не является описанием физических свойств вакуума.' },
        { match: 'МЕТАФИЗИКА', name: 'Основания реальности', core: 'Метафизика задаёт вопросы о наиболее общих основаниях реальности: причинности, возможности, необходимости, тождестве и природе существования.', tension: 'Стремление найти единое основание мира сталкивается с разнообразием явлений и ограниченностью наших способов их описания.', example: 'Вопрос о том, остаётся ли человек тем же самым после глубоких изменений памяти и характера, соединяет проблему тождества с проблемой времени.', question: 'Какие свойства должны сохраняться, чтобы мы продолжали считать объект тем же самым?', limit: 'Метафизические позиции часто являются предметом спора и не должны подаваться как окончательно доказанные факты.' },
        { match: 'ФИЗИКА БЫТИЯ', name: 'Материальный мир и модели', core: 'Эта тема сопоставляет философские вопросы о материи и пространстве с тем, как физика строит проверяемые модели наблюдаемых процессов.', tension: 'Математическая модель может точно описывать измерения, но вопрос о том, что именно она говорит о природе реальности, остаётся философски содержательным.', example: 'Карта маршрута позволяет ориентироваться, но не тождественна самой местности; так же и физическая модель описывает выбранные аспекты явления.', question: 'Какие наблюдения поддерживают модель и какие вопросы остаются за пределами её назначения?', limit: 'Метафоры квантовой физики не следует использовать как доказательство произвольных утверждений о сознании или судьбе.' },
        { match: 'ФИЛОСОФИЯ ДЕЙСТВИЯ', name: 'Намерение, поступок и последствия', core: 'Философия действия исследует, что делает движение поступком, как соотносятся намерение, решение, ответственность и непредвиденные последствия.', tension: 'Доброе намерение не гарантирует хорошего результата, а оценка поступка требует учитывать и мотив, и доступное человеку знание, и последствия.', example: 'Помощь, оказанная без выяснения потребностей другого человека, может оказаться неуместной, несмотря на искреннее желание поддержать.', question: 'Какие последствия можно было предвидеть и какие обязанности возникают после действия?', limit: 'Оценка поступка зависит от контекста и не сводится к одному универсальному критерию.' },
        { match: 'ВИТАЛЬНЫЙ ПОТОК', name: 'Жизнь и становление', core: 'Эта перспектива рассматривает жизнь как процесс развития, обмена, адаптации и взаимозависимости, а не только как неизменный набор признаков.', tension: 'Живые системы сохраняют определённую устойчивость благодаря постоянным изменениям и обмену со средой.', example: 'Организм поддерживает внутреннее равновесие не неподвижностью, а непрерывной регуляцией процессов.', question: 'Какие изменения помогают системе сохранять целостность, а какие разрушают её?', limit: 'Философское описание жизненного процесса не заменяет биологические определения и эмпирические данные.' },
        { match: 'СТАНОВЛЕНИЕ', name: 'Изменение и непрерывность', core: 'Философия становления исследует, как новое возникает из процессов изменения и как сохраняется узнаваемость вещей во времени.', tension: 'Если всё меняется, нужно объяснить, что позволяет говорить о продолжении одного и того же объекта или личности.', example: 'Навык формируется повторением и корректировкой: человек меняется благодаря практике, сохраняя связь с прежним опытом.', question: 'Какие изменения являются развитием, а какие — утратой существенных свойств?', limit: 'Не всякое изменение является прогрессом; направление развития требует отдельного критерия оценки.' },
        { match: 'СТРУКТУРА РАЗУМА', name: 'Понятия и логические связи', core: 'Эта тема исследует, как понятия, правила вывода и модели помогают упорядочивать рассуждение и выявлять скрытые предпосылки.', tension: 'Формальная последовательность не гарантирует истинности вывода, если исходные посылки ошибочны или неполны.', example: 'Аргумент может быть логически корректным по форме, но вести к неверному заключению, если хотя бы одна исходная посылка не подтверждается.', question: 'Какие предпосылки лежат в основе вывода и можно ли проверить каждую из них?', limit: 'Логика оценивает структуру рассуждения, но не всегда самостоятельно устанавливает истинность исходных утверждений.' },
        { match: 'ЭСТЕТИКА ПОРЯДКА', name: 'Форма, пропорция и восприятие', core: 'Эстетическая перспектива исследует, как форма, пропорция, ритм и контраст участвуют в создании выразительности и переживания целого.', tension: 'Симметрия может создавать ощущение устойчивости, тогда как асимметрия привлекает внимание и подчёркивает индивидуальность.', example: 'В архитектуре повторяющиеся элементы задают ритм, а намеренное отклонение от него обозначает вход, центр или важную функцию пространства.', question: 'Какое впечатление создаёт композиция и за счёт каких конкретных элементов?', limit: 'Эстетические оценки зависят от культурного и личного опыта; одну форму нельзя считать универсально прекрасной.' },
        { match: 'ЭТИКА СОЗЕРЦАНИЯ', name: 'Внимание и моральная оценка', core: 'Этическая перспектива связывает качество внимания с уважением к другому человеку, последствиями действий и ответственностью за собственные суждения.', tension: 'Сочувствие помогает учитывать чужой опыт, но не освобождает от необходимости проверять факты и соблюдать справедливые принципы.', example: 'Прежде чем оценить поступок, полезно выяснить обстоятельства, выслушать стороны и отделить доказанные действия от предположений о мотивах.', question: 'Кого затрагивает решение и чьи интересы могут остаться незамеченными?', limit: 'Сочувствие не означает согласие со всеми действиями; этическое решение требует учитывать права и безопасность участников.' },
        { match: 'ЦИФРОВАЯ ОНТОЛОГИЯ', name: 'Цифровые объекты и представления', core: 'Цифровая онтология рассматривает статус данных, виртуальных объектов, программных процессов и идентичности в информационной среде.', tension: 'Цифровой объект может быть воспроизводимым как набор данных, но его доступность, смысл и ценность зависят от платформы, контекста и правил доступа.', example: 'Профиль пользователя состоит из записей и связей, однако не исчерпывает личность и не отражает все стороны реальной жизни.', question: 'Какие свойства цифрового представления совпадают с объектом, а какие являются упрощением?', limit: 'Цифровая модель человека или события не является полным эквивалентом самого человека или события.' },
        { match: 'ЧИСТАЯ ФОРМА', name: 'Абстракция и структура', core: 'Абстракция выделяет некоторые свойства объекта, чтобы исследовать отношения между ними без необходимости воспроизводить все детали исходного явления.', tension: 'Упрощение делает структуру видимой, но может исключить особенности, которые важны для конкретного случая.', example: 'Схема метро показывает линии и пересадки, но не передаёт архитектуру станций, шум, доступность и личный опыт поездки.', question: 'Что модель сохраняет, что отбрасывает и подходит ли это упрощение для поставленной задачи?', limit: 'Абстрактная форма полезна как инструмент, но не должна подменять полный объект.' }
    ];
    const label = String(domain || '').toUpperCase();
    let frame = frames.find(item => label.includes(item.match));
    if (!frame) frame = { name: 'Интерпретационная рамка', core: 'Тему можно рассматривать как систему понятий, опыта и решений. Чтобы рассуждение было ясным, важно отделять наблюдаемые обстоятельства от их объяснения и оценочного отношения.', tension: 'Основное напряжение возникает между стремлением найти общий принцип и необходимостью учитывать конкретные обстоятельства.', example: 'Попробуйте применить идею к реальной ситуации: назовите участников, условия, доступные сведения и возможные последствия разных решений.', question: 'Какой факт, пример или возражение мог бы изменить вашу интерпретацию темы?', limit: 'Обобщение полезно только до тех пор, пока оно не стирает существенные различия между случаями.' };
    const motifReadings = {
        mandala: 'Круговые слои можно читать как переход от частного наблюдения к более широкому целому; центр обозначает вопрос, вокруг которого организуется рассуждение.',
        neural: 'Узлы и соединения подчёркивают, что смысл возникает не только в отдельных элементах, но и в отношениях между ними.',
        prism: 'Грани символизируют разные перспективы: каждая выделяет одни свойства темы и оставляет другие вне фокуса.',
        singularity: 'Сжатие линий к центру показывает концентрацию внимания на предельном вопросе, где привычные объяснения требуют пересмотра.',
        astrolabe: 'Кольца и координаты предлагают рассматривать тему через разные масштабы и временные слои.',
        lemniscate: 'Непрерывная траектория подчёркивает обратную связь и повторное осмысление, в котором результат становится началом следующего цикла.',
        hypercube: 'Пересекающиеся плоскости представляют несколько уровней описания одной темы и необходимость переходить между ними.',
        triangle: 'Три опорные точки показывают взаимосвязь исходного тезиса, критического возражения и более сложного вывода.'
    };
    const seed = Math.abs(hashStr(`${id}|${domain}|${subject}`));
    const angles = [
        `При рассмотрении понятия «${subject}» эта рамка помогает уточнить, какие смыслы относятся к самому явлению, а какие привнесены ожиданиями наблюдателя.`,
        `Понятие «${subject}» становится яснее, если сначала определить его границы, затем рассмотреть конфликтующие объяснения и только после этого формулировать вывод.`,
        `Разговор о «${subject}» требует одновременно удерживать общий принцип и конкретные условия, в которых этот принцип проявляется.`
    ];
    return {
        name: frame.name,
        core: frame.core,
        tension: frame.tension,
        example: frame.example,
        question: frame.question,
        limit: frame.limit,
        angle: angles[seed % angles.length],
        visual: motifReadings[window.__aeonCurrentMotif || ''] || motifReadings.mandala
    };
};

const renderPhilosophyContext = q => {
    const c = q.philosophyContext || getPhilosophyContext(q.domain, q.subjectWord, q.id);
    if (window.AEON_LANG === 'en') {
        const topic = String(q.subjectWord || 'this subject');
        const content = {
            angle: c.angle,
            core: c.core,
            tension: c.tension,
            example: c.example,
            visual: c.visual,
            question: c.question,
            limit: c.limit
        };
        return '<div class="philosophy-context-heading"><span>CONCEPTUAL CONTEXT</span><h2>' + escapeHtml(q.domain || 'Conceptual analysis') + ' • ' + escapeHtml(topic) + '</h2><p>' + escapeHtml(content.angle) + '</p></div>' +
        '<div class="philosophy-context-grid">' +
            '<article class="philosophy-context-card"><span>CONCEPTUAL FRAME</span><p>' + escapeHtml(content.core) + '</p></article>' +
            '<article class="philosophy-context-card"><span>CENTRAL TENSION</span><p>' + escapeHtml(content.tension) + '</p></article>' +
            '<article class="philosophy-context-card"><span>ILLUSTRATIVE EXAMPLE</span><p>' + escapeHtml(content.example) + '</p></article>' +
            '<article class="philosophy-context-card"><span>VISUAL INTERPRETATION</span><p>' + escapeHtml(content.visual) + '</p></article>' +
        '</div>' +
        '<div class="philosophy-context-footer"><div><span>QUESTION FOR REFLECTION</span><p>' + escapeHtml(content.question) + '</p></div><div><span>LIMITS OF INTERPRETATION</span><p>' + escapeHtml(content.limit) + '</p></div></div>';
    }
    if (window.AEON_LANG === 'uk') {
        return '<div class="philosophy-context-heading"><span>КОНЦЕПТУАЛЬНИЙ КОНТЕКСТ</span><h2>' + escapeHtml(c.name) + ' • ' + escapeHtml(q.subjectWord) + '</h2><p>' + escapeHtml(c.angle) + '</p></div>' +
        '<div class="philosophy-context-grid">' +
            '<article class="philosophy-context-card"><span>ПОНЯТТЄВА РАМКА</span><p>' + escapeHtml(c.core) + '</p></article>' +
            '<article class="philosophy-context-card"><span>ГОЛОВНА СУПЕРЕЧНІСТЬ</span><p>' + escapeHtml(c.tension) + '</p></article>' +
            '<article class="philosophy-context-card"><span>ПРАКТИЧНИЙ ПРИКЛАД</span><p>' + escapeHtml(c.example) + '</p></article>' +
            '<article class="philosophy-context-card"><span>ЗНАЧЕННЯ ВІЗУАЛЬНОГО ОБРАЗУ</span><p>' + escapeHtml(c.visual) + '</p></article>' +
        '</div>' +
        '<div class="philosophy-context-footer"><div><span>ЗАПИТАННЯ ДЛЯ РОЗДУМІВ</span><p>' + escapeHtml(c.question) + '</p></div><div><span>МЕЖІ ІНТЕРПРЕТАЦІЇ</span><p>' + escapeHtml(c.limit) + '</p></div></div>';
    }
    return '<div class="philosophy-context-heading"><span>КОНЦЕПТУАЛЬНЫЙ КОНТЕКСТ</span><h2>' + escapeHtml(c.name) + ' • ' + escapeHtml(q.subjectWord) + '</h2><p>' + escapeHtml(c.angle) + '</p></div>' +
        '<div class="philosophy-context-grid">' +
            '<article class="philosophy-context-card"><span>ПОНЯТИЙНАЯ РАМКА</span><p>' + escapeHtml(c.core) + '</p></article>' +
            '<article class="philosophy-context-card"><span>ГЛАВНОЕ НАПРЯЖЕНИЕ</span><p>' + escapeHtml(c.tension) + '</p></article>' +
            '<article class="philosophy-context-card"><span>ПРИМЕР ИЗ ОПЫТА</span><p>' + escapeHtml(c.example) + '</p></article>' +
            '<article class="philosophy-context-card"><span>СМЫСЛ ВИЗУАЛЬНОГО ОБРАЗА</span><p>' + escapeHtml(c.visual) + '</p></article>' +
        '</div>' +
        '<div class="philosophy-context-footer"><div><span>ВОПРОС ДЛЯ РАЗМЫШЛЕНИЯ</span><p>' + escapeHtml(c.question) + '</p></div><div><span>ГРАНИЦЫ ИНТЕРПРЕТАЦИИ</span><p>' + escapeHtml(c.limit) + '</p></div></div>';
};

const philosophyContextPlainText = q => {
    const c = q.philosophyContext || getPhilosophyContext(q.domain, q.subjectWord, q.id);
    if (window.AEON_LANG === 'en') {
        return [
            'CONCEPTUAL CONTEXT • ' + c.name,
            c.angle,
            'CONCEPTUAL FRAME: ' + c.core,
            'CENTRAL TENSION: ' + c.tension,
            'ILLUSTRATIVE EXAMPLE: ' + c.example,
            'VISUAL INTERPRETATION: ' + c.visual,
            'QUESTION FOR REFLECTION: ' + c.question,
            'LIMITS OF INTERPRETATION: ' + c.limit
        ].join('\n');
    }
    if (window.AEON_LANG === 'uk') {
        return [
            'КОНЦЕПТУАЛЬНИЙ КОНТЕКСТ • ' + c.name,
            c.angle,
            'Поняттєва рамка: ' + c.core,
            'Головна суперечність: ' + c.tension,
            'Практичний приклад: ' + c.example,
            'Значення візуального образу: ' + c.visual,
            'Запитання для роздумів: ' + c.question,
            'Межі інтерпретації: ' + c.limit
        ].join('\\n');
    }
    return [
        'КОНЦЕПТУАЛЬНЫЙ КОНТЕКСТ • ' + c.name,
        c.angle,
        'Понятийная рамка: ' + c.core,
        'Главное напряжение: ' + c.tension,
        'Пример: ' + c.example,
        'Визуальный образ: ' + c.visual,
        'Вопрос: ' + c.question,
        'Границы интерпретации: ' + c.limit
    ].join('\n');
};


const buildSemanticNarrative = (language, subject, id, archetype) => {
    const topic=String(subject.w||(language==='en'?'the subject':'тема'));
    const domain=String(subject.domain||'Conceptual analysis');
    const value=domain.toLocaleLowerCase();
    const category=/эпистем|гносе|познани|epistem|knowledge|truth|logic|dialect|пізнан|знан/.test(value)?'knowledge'
        :/этик|морал|совест|ethic|moral|conscience|етик|совіст/.test(value)?'ethics'
        :/темпорал|врем|памят|time|memory|tempor|час|пам'ят/.test(value)?'time'
        :/хаос|сложн|энтроп|асиммет|систем|кибернет|complex|chaos|entropy|asymmetr|cybernet|system|network|складн/.test(value)?'systems'
        :/феномен|когнит|восприяти|сознани|интуиц|phenom|cognit|perception|awareness|experience|інту|усвідом/.test(value)?'experience'
        :/эстет|симмет|гармони|aesth|symmetry|harmony|естет|гармон/.test(value)?'form'
        :/экзист|свобод|жизн|действ|choice|freedom|exist|vital|action|life|житт/.test(value)?'agency':'reality';
    const bank={
        ru:{
            knowledge:['Эпистемологический подход выясняет, на каких основаниях утверждение становится знанием и как проверить эти основания.','Уверенность не гарантирует достоверности: источник может быть неполным, а способ проверки — ошибочным.','При проверке сообщения сопоставьте первичный источник, дату, способ получения сведений и независимые подтверждения.','Отделите наблюдение от интерпретации и назовите данные, которые могли бы изменить вашу позицию.','Какие независимые сведения могли бы подтвердить или опровергнуть исходное объяснение?'],
            agency:['Экзистенциальная перспектива связывает свободу с реальными условиями, личным выбором и ответственностью за последствия.','Человек не выбирает все обстоятельства, однако решения меняют возможности для него и других людей.','Выбор профессии зависит не только от желания, но и от навыков, ресурсов, обязанностей и состояния рынка.','Отделите обстоятельства, которые сейчас нельзя изменить, от решений, на которые вы можете повлиять.','Какая часть решения зависит от ваших ценностей, а какая — от внешних ограничений?'],
            systems:['Теория сложных систем изучает взаимодействия множества элементов, обратную связь и чувствительность к начальным условиям.','Наблюдаемый порядок не гарантирует полной предсказуемости, а нерегулярность не доказывает отсутствия структуры.','Погодные процессы, транспортные потоки и распространение информации зависят от множества взаимосвязанных факторов.','Разделите систему на элементы, найдите обратные связи и укажите, каких данных не хватает для обоснованного прогноза.','Какие взаимодействия могли породить наблюдаемый результат и как проверить это объяснение?'],
            time:['Философия времени рассматривает последовательность событий, длительность, память и влияние прошлого на решения в настоящем.','Одинаковые по часам интервалы могут переживаться по-разному, а воспоминание не является точной записью прошлого.','Ожидание и сосредоточенная работа могут длиться одинаково, но оставлять разное ощущение времени.','Отделите хронологию событий от воспоминаний о них и проверьте сведения независимо от памяти.','Какие части воспоминания подтверждаются записями или свидетельствами, а какие могли измениться?'],
            experience:['Феноменологический анализ описывает, как явление дано в опыте и как внимание, ожидания и обстоятельства влияют на восприятие.','Личное переживание важно, но само по себе не всегда устанавливает внешнюю причину события.','Один и тот же звук может восприниматься как предупреждение, помеха или музыка в зависимости от ситуации.','Сначала опишите непосредственное наблюдение, а затем отдельно сформулируйте возможное объяснение.','Какая часть впечатления относится к событию, а какая возникает из вашей интерпретации?'],
            ethics:['Этический анализ оценивает намерения, последствия решения, права участников и справедливость распределения рисков.','Польза для одной стороны может создавать издержки для другой, поэтому одного критерия недостаточно.','Использование персональных данных оценивают по согласию, цели обработки, объёму сведений и риску вреда.','Назовите затронутые стороны, возможный вред и более безопасные альтернативы до принятия решения.','Кто получает пользу, кто несёт риск и учтены ли интересы всех затронутых людей?'],
            form:['Эстетический анализ рассматривает форму, пропорцию, контраст и культурный контекст, через которые возникает выразительность.','Гармония поддерживает целостность, но нарушение ожиданий иногда создаёт необходимое смысловое напряжение.','Повтор формы объединяет композицию, а смещение одного акцента направляет внимание и меняет баланс.','Опишите визуальные признаки отдельно от личной оценки и сравните несколько способов прочтения.','Какие элементы создают равновесие, а какие намеренно нарушают его ради выразительности?'],
            reality:['Онтологический анализ уточняет, что существует в ситуации и какие свойства зависят от отношений между объектами.','То, что кажется самостоятельным объектом, часто зависит от среды, правил описания и взаимодействия с другими элементами.','Цифровой документ существует как данные, но доступность зависит от носителя, формата, программы и сохранности файла.','Определите объект, его свойства, условия существования и связи, без которых он изменился бы или перестал функционировать.','Какие свойства принадлежат самому объекту, а какие возникают только во взаимодействии со средой?']
        },
        en:{
            knowledge:['Epistemology asks what makes a claim count as knowledge and which methods can test its grounds.','Confidence does not guarantee reliability: a source may be incomplete or the verification method may be flawed.','When checking a report, compare the primary source, date, data-collection method, and independent confirmation.','Separate observation from interpretation and state what evidence could change your position.','What independent evidence could confirm or challenge the initial explanation?'],
            agency:['An existential perspective connects freedom with real conditions, personal choice, and responsibility for consequences.','People do not choose every circumstance, yet their decisions change the options available to themselves and others.','A career choice depends on skills, resources, obligations, and the labour market as well as personal preference.','Separate conditions you cannot currently change from decisions you can meaningfully influence.','Which part of the decision reflects your values, and which part is shaped by external constraints?'],
            systems:['Complex-systems theory studies interactions among many elements, feedback loops, and sensitivity to initial conditions.','An observable pattern does not guarantee predictability, while irregularity does not prove that structure is absent.','Weather, traffic, and information flows change through the interaction of many connected factors.','Map the system’s elements, identify feedback, and state which data are missing for a defensible forecast.','Which interactions could have produced the observed result, and how could that explanation be tested?'],
            time:['The philosophy of time examines sequence, duration, memory, and the ways the past shapes decisions in the present.','Equal measured intervals can feel different, and a memory is not an exact recording of the past.','Waiting and focused work can last the same number of minutes while leaving different impressions of duration.','Separate event chronology from recollection and check which details can be confirmed independently of memory.','Which parts of a recollection are supported by records or witnesses, and which may have changed?'],
            experience:['Phenomenological analysis describes how something appears in experience and how attention, expectations, and circumstances shape perception.','Personal experience matters, but it does not always establish the external cause of an event.','The same sound may be perceived as a warning, an interruption, or music depending on the situation.','Describe what is directly observed first, then state a possible explanation separately.','Which part of the impression belongs to the event, and which part comes from interpretation?'],
            ethics:['Ethical analysis considers intentions, consequences, the rights of those involved, and how risks are distributed.','A benefit for one group can create costs for another, so a single criterion is rarely sufficient.','The use of personal data should be assessed through consent, purpose, scope, and the risk of harm.','Identify affected groups, possible harms, and safer alternatives before making a decision.','Who benefits, who carries the risk, and have affected people’s interests been considered?'],
            form:['Aesthetic analysis considers form, proportion, contrast, and cultural context as sources of expressive meaning.','Harmony can support coherence, while a deliberate break in expectation can create necessary tension.','Repeating a shape unifies a composition, while shifting one accent redirects attention and changes its balance.','Describe visible features separately from personal judgment and compare more than one interpretation.','Which elements create balance, and which deliberately disturb it to produce expression?'],
            reality:['Ontological analysis clarifies what exists in a situation and which properties depend on relations between objects.','What appears to be an independent object often depends on its environment, descriptive rules, and interaction with other elements.','A digital document exists as data, but access depends on a device, file format, software, and file integrity.','Identify the object, its properties, its conditions of existence, and the relations without which it would change or cease to function.','Which properties belong to the object itself, and which emerge only through interaction with an environment?']
        },
        uk:{
            knowledge:['Епістемологічний підхід з’ясовує, за яких підстав твердження стає знанням і як ці підстави можна перевірити.','Упевненість не гарантує достовірності: джерело може бути неповним, а спосіб перевірки — помилковим.','Перевіряючи повідомлення, зіставте першоджерело, дату, метод отримання даних і незалежні підтвердження.','Відокремте спостереження від тлумачення та назвіть дані, які могли б змінити вашу позицію.','Які незалежні відомості могли б підтвердити або спростувати початкове пояснення?'],
            agency:['Екзистенційна перспектива пов’язує свободу з реальними умовами, особистим вибором і відповідальністю за наслідки.','Людина не обирає всіх обставин, однак її рішення змінюють можливості для неї та інших людей.','Вибір професії залежить не лише від бажань, а й від навичок, ресурсів, обов’язків та стану ринку праці.','Відокремте обставини, які зараз неможливо змінити, від рішень, на які ви справді можете вплинути.','Яка частина рішення відображає ваші цінності, а яка зумовлена зовнішніми обмеженнями?'],
            systems:['Теорія складних систем вивчає взаємодію багатьох елементів, зворотні зв’язки та чутливість до початкових умов.','Спостережуваний порядок не гарантує повної передбачуваності, а нерегулярність не доводить відсутності структури.','Погодні процеси, транспортні потоки й поширення інформації змінюються під впливом багатьох взаємопов’язаних чинників.','Розділіть систему на елементи, знайдіть зворотні зв’язки та вкажіть, яких даних бракує для обґрунтованого прогнозу.','Які взаємодії могли спричинити спостережуваний результат і як перевірити це пояснення?'],
            time:['Філософія часу розглядає послідовність подій, тривалість, пам’ять і вплив минулого на рішення в теперішньому.','Однакові виміряні проміжки можуть переживатися по-різному, а спогад не є точним записом минулого.','Очікування та зосереджена робота можуть тривати однаково, але залишати різне відчуття тривалості.','Відокремте хронологію подій від спогадів і перевірте відомості незалежно від пам’яті.','Які частини спогаду підтверджуються записами чи свідченнями, а які могли змінитися з часом?'],
            experience:['Феноменологічний аналіз описує, як явище постає в досвіді та як увага, очікування й обставини впливають на сприйняття.','Особисте переживання важливе, але саме по собі не завжди встановлює зовнішню причину події.','Той самий звук може сприйматися як попередження, перешкода або музика залежно від ситуації.','Спочатку опишіть безпосереднє спостереження, а потім окремо сформулюйте можливе пояснення.','Яка частина враження належить події, а яка є результатом тлумачення?'],
            ethics:['Етичний аналіз оцінює наміри, наслідки рішення, права учасників і справедливість розподілу ризиків.','Користь для однієї сторони може створювати витрати для іншої, тому одного критерію недостатньо.','Використання персональних даних слід оцінювати за згодою, метою обробки, обсягом відомостей і ризиком шкоди.','Назвіть сторони, яких стосується рішення, можливу шкоду та безпечніші альтернативи до його ухвалення.','Хто отримує користь, хто несе ризик і чи враховано інтереси всіх залучених людей?'],
            form:['Естетичний аналіз розглядає форму, пропорцію, контраст і культурний контекст, через які твір набуває виразності.','Гармонія підтримує цілісність, але свідоме порушення очікувань іноді створює смислову напругу.','Повторення форми об’єднує композицію, а зміщення одного акценту спрямовує увагу й змінює баланс.','Опишіть видимі ознаки окремо від особистої оцінки та порівняйте кілька можливих прочитань.','Які елементи створюють рівновагу, а які навмисно порушують її заради виразності?'],
            reality:['Онтологічний аналіз уточнює, що існує в певній ситуації та які властивості залежать від відносин між об’єктами.','Те, що здається самостійним об’єктом, часто залежить від середовища, правил опису та взаємодії з іншими елементами.','Цифровий документ існує як дані, але доступ залежить від носія, формату, програми та цілісності файла.','Визначте об’єкт, його властивості, умови існування та зв’язки, без яких він змінився б або припинив функціонувати.','Які властивості належать самому об’єкту, а які виникають лише під час взаємодії із середовищем?']
        }
    };
    const profile=(bank[language]||bank.ru)[category]||(bank[language]||bank.ru).reality;
    const frame=profile[0],tension=profile[1],example=profile[2],practice=profile[3],question=profile[4];
    const opening=language==='en'?'The subject "'+topic+'" in "'+domain+'" is examined by defining the question before drawing conclusions.':language==='uk'?'Тему «'+topic+'» у напрямі «'+domain+'» розглянуто через чітке визначення питання перед формулюванням висновків.':'Тема «'+topic+'» у напряме «'+domain+'» рассматривается через точное определение вопроса до формулирования выводов.';
    const labels=language==='en'?{thesis:'Thesis: ',antithesis:'Antithesis: ',synthesis:'Synthesis: ',axiom:'CORE AXIOM: ',manifest:'MANIFESTO: '}:language==='uk'?{thesis:'Теза: ',antithesis:'Антитеза: ',synthesis:'Синтез: ',axiom:'ОСНОВНА АКСІОМА: ',manifest:'МАНІФЕСТ: '}:{thesis:'Тезис: ',antithesis:'Антитезис: ',synthesis:'Синтез: ',axiom:'ОСНОВНАЯ АКСИОМА: ',manifest:'МАНИФЕСТ: '};
    const focus=language==='en'?'Phenomenological focus: how "'+topic+'" is experienced in a concrete situation, which expectations guide attention, and which details may be overlooked.':language==='uk'?'Феноменологічний фокус: як «'+topic+'» переживається в конкретній ситуації, які очікування спрямовують увагу та які деталі можна не помітити.':'Феноменологический фокус: как «'+topic+'» переживается в конкретной ситуации, какие ожидания направляют внимание и какие детали могут остаться незамеченными.';
    const limit=language==='en'?'This conceptual framework supports reflection; it does not verify every factual claim or replace primary sources.':language==='uk'?'Ця поняттєва рамка допомагає міркувати, але не перевіряє кожне фактичне твердження й не замінює першоджерел.':'Эта понятийная рамка помогает рассуждать, но не проверяет каждое фактическое утверждение и не заменяет первоисточники.';
    const visual=language==='en'?'The visual archetype "'+String(archetype.name||'procedural composition')+'" is a symbolic model of the topic’s relationships, not evidence for a factual claim.':language==='uk'?'Візуальний архетип «'+String(archetype.name||'процедурна композиція')+'» є символічною моделлю зв’язків теми, а не доказом фактів.':'Визуальный архетип «'+String(archetype.name||'процедурная композиция')+'» служит символической моделью связей темы, а не доказательством фактов.';
    const text=[opening,frame,tension,example,practice,limit].join(' ');
    const explanation=[frame,example,limit].join(' ');
    const dialectic=labels.thesis+frame+' '+labels.antithesis+tension+' '+labels.synthesis+practice;
    const axiom=labels.axiom+(language==='en'?'separate observation, interpretation, and judgment.':language==='uk'?'відокремлюйте спостереження, тлумачення та оцінку.':'отделяйте наблюдение, интерпретацию и оценку.');
    const manifest=labels.manifest+(language==='en'?'Investigate carefully, distinguish evidence from interpretation, and revise conclusions when stronger information appears.':language==='uk'?'Досліджуйте уважно, відокремлюйте докази від тлумачень і переглядайте висновки за наявності надійніших даних.':'Исследуйте внимательно, отделяйте доказательства от толкований и пересматривайте выводы при появлении более надёжных данных.');
    const philosophyContext={name:domain,angle:opening,core:frame,tension,example,visual,question,limit};
    return {text,explanation,dialectic,phenomenology:focus,corollary:practice,axiom,manifest,philosophyContext};
};

const buildData = (id) => {
    if (document.documentElement.lang === 'uk' || window.AEON_LANG === 'uk') {
        setSeed(id);
        const dark = rInt(0, 100) > 15;
        const hue = rInt(0, 360);
        const bg = `hsl(${hue}, ${rInt(12, 26)}%, ${dark ? rInt(3, 7) : rInt(92, 97)}%)`;
        const tx = dark ? `hsl(${hue}, 14%, 95%)` : `hsl(${hue}, 22%, 10%)`;
        const txInv = dark ? '#050507' : '#ffffff';
        const acHue = (hue + rInt(135, 225)) % 360;
        const ac = `hsl(${acHue}, ${rInt(82, 98)}%, ${dark ? rInt(60, 76) : rInt(38, 52)}%)`;
        const acHover = `hsl(${acHue}, ${rInt(85, 100)}%, ${dark ? rInt(70, 86) : rInt(28, 42)}%)`;
        const topics = [
            {w:'Істина',domain:'Епістемологія',motif:'mandala'},
            {w:'Свобода',domain:'Екзистенціалізм',motif:'lemniscate'},
            {w:'Реальність',domain:'Онтологія',motif:'hypercube'},
            {w:'Усвідомлення',domain:'Феноменологія',motif:'mandala'},
            {w:'Життя',domain:'Філософія життя',motif:'lemniscate'},
            {w:'Ентропія',domain:'Складність і хаос',motif:'prism'},
            {w:'Пам’ять',domain:'Темпоральність',motif:'astrolabe'},
            {w:'Ілюзія',domain:'Когнітивна філософія',motif:'prism'},
            {w:'Нескінченність',domain:'Космологія',motif:'lemniscate'},
            {w:'Матерія',domain:'Філософія природи',motif:'hypercube'},
            {w:'Гармонія',domain:'Естетика',motif:'mandala'},
            {w:'Ідентичність',domain:'Особиста ідентичність',motif:'neural'},
            {w:'Час',domain:'Філософія часу',motif:'astrolabe'},
            {w:'Вибір',domain:'Етика',motif:'triangle'},
            {w:'Знання',domain:'Епістемологія',motif:'prism'},
            {w:'Зміна',domain:'Метафізика',motif:'lemniscate'}
        ];
        const subject = rArr(topics);
        const archetypesUk = [
            {name:'САКРАЛЬНА ГЕОМЕТРІЯ',desc:'Концентричні орбіти й багатокутні проєкції формують збалансований порядок навколо центральної точки сенсу.'},
            {name:'ЦИФРОВИЙ МОНОЛІТ',desc:'Вертикальні та горизонтальні шари уособлюють структурну пам’ять і сталі принципи в мінливому середовищі.'},
            {name:'КВАНТОВА ІНТЕРФЕРЕНЦІЯ',desc:'Накладання хвильових фронтів показує, як протилежні імпульси можуть утворювати новий візерунок сприйняття.'},
            {name:'ФРАКТАЛЬНІ ОРБІТИ',desc:'Самоподібні спіральні траєкторії демонструють, як мала частина може відтворювати структуру більшого цілого.'},
            {name:'БРУТАЛІСТСЬКА МАТРИЦЯ',desc:'Монументальна координатна сітка з виразними діагональними поділами підкреслює структуру й усуває зайвий декор.'},
            {name:'НЕЙРОННЕ СУЗІР’Я',desc:'Мережа пов’язаних вузлів візуалізує виникнення зв’язків між віддаленими ідеями.'},
            {name:'ГОРИЗОНТ ПОРОЖНЕЧІ',desc:'Абстрактне світло над безмежною площиною розмиває звичні міри відстані й часу.'},
            {name:'ПРИЗМА ЕНТРОПІЇ',desc:'Кристалічні грані розщеплюють єдиний промінь сприйняття на незалежні перспективи.'}
        ];
        const archIdx = rInt(0, archetypesUk.length - 1);
        const archetype = archetypesUk[archIdx];
        const openings = [
            'Розмова про «' + subject.w.toLowerCase() + '» починається там, де звичні припущення зустрічаються з межами досвіду.',
            'Щоб зрозуміти «' + subject.w.toLowerCase() + '», варто дослідити умови, які визначають те, що можна пізнати й обрати.',
            subject.w + ' — не лише абстрактне поняття: воно впливає на те, як люди тлумачать події та ухвалюють рішення.',
            'Уважне дослідження теми «' + subject.w.toLowerCase() + '» розкриває зв’язок між особистим досвідом і ширшими системами.'
        ];
        const tensions = [
            'Стале пояснення додає ясності, проте може не врахувати мінливий контекст, у якому застосовується ідея.',
            'Прагнення певності може суперечити потребі залишатися відкритими до доказів та альтернативних поглядів.',
            'Особистий вибір відбувається в умовах, які водночас відкривають можливості й обмежують дію.',
            'Модель допомагає побачити закономірності, але все одно може залишити важливі частини явища нез’ясованими.'
        ];
        const turns = [
            'Корисніший підхід робить власні припущення явними й перевіряє їх за допомогою іншого пояснення.',
            'Розуміння стає точнішим, коли спостереження, тлумачення та оцінку розділено.',
            'Наступний крок — зіставити наявні докази й визначити, що залишається невідомим.',
            'Відповідальний висновок визнає цінність ідеї та межі її застосування.'
        ];
        const endings = [
            'Сенс стає яснішим, коли роздуми пов’язані з конкретним досвідом.',
            'Найсильніший висновок залишається відкритим до перегляду, коли з’являються переконливіші докази.',
            'Зважене рішення поєднує свободу дії з відповідальністю за наслідки.',
            'Запитання залишається продуктивним, бо запрошує до подальшого дослідження, а не до остаточного гасла.'
        ];
        const text = rArr(openings) + ' ' + rArr(tensions) + ' ' + rArr(turns) + ' ' + rArr(endings);
        const explanation = 'Цей блок розглядає тему «' + subject.w.toLowerCase() + '» крізь призму напряму «' + subject.domain.toLowerCase() + '». Він поєднує ключові припущення, конкуруючі тлумачення та практичні межі висновку.';
        const dialectic = 'Теза: чітка рамка допомагає впорядкувати досвід. Антитеза: кожна рамка щось залишає поза увагою та спирається на припущення. Синтез: користуйтеся рамкою, водночас перевіряючи її межі доказами й альтернативними поглядами.';
        const phenomenology = 'Феноменологічний фокус: як «' + subject.w.toLowerCase() + '» переживається в повсякденному житті, які очікування спрямовують увагу та які деталі можуть залишитися поза автоматичною оцінкою.';
        const corollary = 'Практичний наслідок: назвіть припущення, що лежить в основі рішення, зіставте його з іншим поясненням і зважте наслідки перед дією.';
        const axiom = 'ОСНОВНА АКСІОМА: відокремлюйте спостереження, тлумачення та вибір.';
        const manifest = 'МАНІФЕСТ: досліджуйте глибоко, формулюйте твердження обережно й дійте свідомо.';
        const author = 'AEON CORE • ' + rArr(['СПОСТЕРІГАЧ','АРХІТЕКТОР','МИСЛИТЕЛЬ','СВІДОК','ДОСЛІДНИК','СИНТЕЗАТОР']);
        const imgMix = `hsl(${rInt(0,360)}, ${rInt(55,95)}%, ${rInt(32,65)}%)`;
        const entropy = (12 + rand() * 86).toFixed(3);
        const sig = computeSig(id + '|' + text + '|' + author);
        const philosophyContext = {
            name:subject.domain,
            angle:'Поняття «' + subject.w.toLowerCase() + '» розглядається через його передумови, практичні наслідки та перспективи людей, яких воно стосується.',
            core:'Щоб прояснити зміст поняття «' + subject.w.toLowerCase() + '», визначте його межі та відокремте спостереження від тлумачень перед формулюванням висновків.',
            tension:'Зрозуміле пояснення спрощує складне питання, але може не врахувати контекст, компроміси, конкуруючі інтереси або докази, що суперечать початковому погляду.',
            example:'Уявімо рішення, пов’язане з темою «' + subject.w.toLowerCase() + '». Порівняйте цілі, доступну інформацію, обмеження та ймовірні наслідки для кожного учасника.',
            visual:'Візуальна структура показує зв’язки між поняттями. Повторювані форми позначають закономірності, перетини — взаємодію, а відкритий простір — те, що залишається невизначеним.',
            question:'Яке припущення щодо теми «' + subject.w.toLowerCase() + '» найважливіше перевірити та які докази могли б змінити поточне тлумачення?',
            limit:'Поняттєва модель є інструментом для роздумів, а не повним описом кожної людини чи ситуації.'
        };
        const narrative = buildSemanticNarrative('uk',subject,id,archetype);
        return {
            id,hue,bg,tx,txInv,ac,acHover,mix:rArr(blnd),imgMix,
            text,explanation,dialectic,phenomenology,corollary,axiom,manifest,
            author,archIdx,archetype:archetype.name,archetypeDesc:archetype.desc,
            subjectWord:subject.w,domain:subject.domain,motif:subject.motif,
            philosophyContext,dark,entropy,sig,
            link:'URI-' + id.length + 'CH-' + id.slice(0,4).toUpperCase(),
            ...narrative
        };
    }
    if (window.AEON_LANG === 'en') {
        setSeed(id);
        const dark = rInt(0,100) > 15;
        const hue = rInt(0,360);
        const bg = 'hsl(' + hue + ', ' + rInt(12,26) + '%, ' + (dark ? rInt(3,7) : rInt(92,97)) + '%)';
        const tx = dark ? 'hsl(' + hue + ', 14%, 95%)' : 'hsl(' + hue + ', 22%, 10%)';
        const txInv = dark ? '#050507' : '#ffffff';
        const acHue = (hue + rInt(135,225)) % 360;
        const ac = 'hsl(' + acHue + ', ' + rInt(82,98) + '%, ' + (dark ? rInt(60,76) : rInt(38,52)) + '%)';
        const acHover = 'hsl(' + acHue + ', ' + rInt(85,100) + '%, ' + (dark ? rInt(70,86) : rInt(28,42)) + '%)';
        const topics = [
            {w:'Truth',domain:'Epistemology',motif:'mandala'},
            {w:'Freedom',domain:'Existentialism',motif:'lemniscate'},
            {w:'Reality',domain:'Ontology',motif:'hypercube'},
            {w:'Awareness',domain:'Phenomenology',motif:'mandala'},
            {w:'Life',domain:'Philosophy of life',motif:'lemniscate'},
            {w:'Entropy',domain:'Complexity and chaos',motif:'prism'},
            {w:'Memory',domain:'Temporality',motif:'astrolabe'},
            {w:'Illusion',domain:'Cognitive philosophy',motif:'prism'},
            {w:'Infinity',domain:'Cosmology',motif:'lemniscate'},
            {w:'Matter',domain:'Philosophy of nature',motif:'hypercube'},
            {w:'Harmony',domain:'Aesthetics',motif:'mandala'},
            {w:'Identity',domain:'Personal identity',motif:'neural'},
            {w:'Time',domain:'Philosophy of time',motif:'astrolabe'},
            {w:'Choice',domain:'Ethics',motif:'triangle'},
            {w:'Knowledge',domain:'Epistemology',motif:'prism'},
            {w:'Change',domain:'Metaphysics',motif:'lemniscate'}
        ];
        const subject = rArr(topics);
        const archetypesEn = [
            {name:'SACRED GEOMETRY',desc:'Concentric resonant orbits and polygonal projections create a balanced order around a central point of meaning.'},
            {name:'DIGITAL MONOLITH',desc:'Vertical and horizontal layers represent structural memory and stable principles within a changing environment.'},
            {name:'QUANTUM INTERFERENCE',desc:'Overlapping wave fronts suggest how opposing impulses can create a new pattern of perception.'},
            {name:'FRACTAL ORBITS',desc:'Self-similar spiral paths show how a small part can echo the structure of a larger whole.'},
            {name:'BRUTALIST MATRIX',desc:'A monumental coordinate grid with strong diagonal divisions emphasizes structure and removes decorative noise.'},
            {name:'NEURAL CONSTELLATION',desc:'A network of connected nodes visualizes the emergence of relationships between distant ideas.'},
            {name:'HORIZON OF THE VOID',desc:'An abstract light above an infinite plane dissolves familiar measures of distance and time.'},
            {name:'PRISM OF ENTROPY',desc:'Crystalline facets split a single beam of perception into independent perspectives.'}
        ];
        const archIdx = rInt(0,archetypesEn.length - 1);
        const archetype = archetypesEn[archIdx];
        const openings = [
            'The question of ' + subject.w.toLowerCase() + ' begins where familiar assumptions meet the limits of experience.',
            'To understand ' + subject.w.toLowerCase() + ', we must examine the conditions that shape what can be known and chosen.',
            subject.w + ' is not merely an abstract concept; it influences how people interpret events and make decisions.',
            'A careful study of ' + subject.w.toLowerCase() + ' reveals the relationship between personal experience and wider systems.'
        ];
        const tensions = [
            'A stable explanation can provide clarity, yet it may overlook the changing context in which the idea is used.',
            'The desire for certainty can conflict with the need to remain open to evidence and alternative perspectives.',
            'Individual choices take place within conditions that both enable action and place limits on it.',
            'A model can reveal patterns while still leaving important parts of the subject unexplained.'
        ];
        const turns = [
            'A more useful approach makes its assumptions explicit and tests them against a different explanation.',
            'Understanding improves when observation, interpretation, and judgment are kept separate.',
            'The next step is to compare the available evidence and identify what remains uncertain.',
            'A responsible conclusion recognizes both the value of the idea and the limits of its application.'
        ];
        const endings = [
            'Meaning becomes clearer when reflection is connected with concrete experience.',
            'The strongest conclusion remains open to revision when better evidence becomes available.',
            'A thoughtful decision joins freedom of action with responsibility for its consequences.',
            'The question remains productive because it invites further investigation rather than a final slogan.'
        ];
        const text = rArr(openings) + ' ' + rArr(tensions) + ' ' + rArr(turns) + ' ' + rArr(endings);
        const explanation = 'This block explores ' + subject.w.toLowerCase() + ' through ' + subject.domain.toLowerCase() + '. It connects key assumptions, competing interpretations, and the practical limits of the conclusion.';
        const dialectic = 'Thesis: a clear framework helps organize experience. Antithesis: every framework leaves out details and depends on assumptions. Synthesis: use a framework while testing its limits against evidence and alternative views.';
        const phenomenology = 'Phenomenological focus: how ' + subject.w.toLowerCase() + ' is experienced in everyday life, which expectations shape attention, and which details may be missed by automatic judgment.';
        const corollary = 'Practical implication: state the assumption behind your decision, test it against another explanation, and consider the consequences before acting.';
        const axiom = 'CORE AXIOM: distinguish observation, interpretation, and choice.';
        const manifest = 'MANIFESTO: investigate deeply, make claims carefully, and act consciously.';
        const author = 'AEON CORE • ' + rArr(['THE OBSERVER','THE ARCHITECT','THE THINKER','THE WITNESS','THE EXPLORER','THE SYNTHESIST']);
        const imgMix = 'hsl(' + rInt(0,360) + ', ' + rInt(55,95) + '%, ' + rInt(32,65) + '%)';
        const entropy = (12 + rand() * 86).toFixed(3);
        const sig = computeSig(id + '|' + text + '|' + author);
        const philosophyContext = {
            name:subject.domain,
            angle:'A conceptual view of ' + subject.w.toLowerCase() + ' through the lens of ' + subject.domain.toLowerCase() + '.',
            core:'The subject is best understood by defining its central terms, examining the assumptions behind them, and distinguishing evidence from interpretation.',
            tension:'The central tension lies between the desire for a stable explanation and the changing conditions in which people experience and apply the idea.',
            example:'A person may interpret the same situation differently as their information, goals, and circumstances change. The example shows why context matters when drawing conclusions.',
            visual:'The visual structure represents relationships among concepts. Repeated forms suggest patterns, intersections suggest interaction, and open space marks what remains uncertain.',
            question:'Which assumption would you need to test before accepting the main conclusion?',
            limit:'A conceptual model is an aid to thought, not a complete description of every person or situation.'
        };
        const narrative = buildSemanticNarrative('en',subject,id,archetype);
        return {
            id,hue,bg,tx,txInv,ac,acHover,mix:rArr(blnd),imgMix,
            text,explanation,dialectic,phenomenology,corollary,axiom,manifest,
            author,archIdx,archetype:archetype.name,archetypeDesc:archetype.desc,
            subjectWord:subject.w,domain:subject.domain,motif:subject.motif,
            philosophyContext,dark,entropy,sig,
            link:'URI-' + id.length + 'CH-' + id.slice(0,4).toUpperCase(),
            ...narrative
        };
    }
    setSeed(id);
    const dark = rInt(0, 100) > 15;
    const hue = rInt(0, 360);
    const bg = `hsl(${hue}, ${rInt(12, 26)}%, ${dark ? rInt(3, 7) : rInt(92, 97)}%)`;
    const tx = dark ? `hsl(${hue}, 14%, 95%)` : `hsl(${hue}, 22%, 10%)`;
    const txInv = dark ? '#050507' : '#ffffff';
    const acHue = (hue + rInt(135, 225)) % 360;
    const ac = `hsl(${acHue}, ${rInt(82, 98)}%, ${dark ? rInt(60, 76) : rInt(38, 52)}%)`;
    const acHover = `hsl(${acHue}, ${rInt(85, 100)}%, ${dark ? rInt(70, 86) : rInt(28, 42)}%)`;

    const s = rArr(subjects);
    const archIdx = rArr(s.archPool);
    const archObj = archetypes[archIdx];
    const narrative = buildSemanticNarrative('ru',s,id,archObj);
    const author = `${rArr(authP)} ${rArr(authS)}`;
    const archetype = archObj.name;
    const archetypeDesc = archObj.desc;
    const mix = rArr(blnd);
    const imgMix = `hsl(${rInt(0, 360)}, ${rInt(55, 95)}%, ${rInt(32, 65)}%)`;
    const entropy = (12 + rand() * 86).toFixed(3);
    const sig = computeSig(`${id}|${narrative.text}|${author}`);
    const philosophyContext = getPhilosophyContext(s.domain, s.w, id);

    return {
        id, hue, bg, tx, txInv, ac, acHover, mix, imgMix,
        author,
        archIdx, archetype, archetypeDesc, subjectWord: s.w, domain: s.domain, motif: s.motif,
        dark, entropy, sig,
        link: `URI-${id.length}CH-${id.slice(0, 4).toUpperCase()}`,
        ...narrative
    };
};

let hist = [], pos = -1, zen = false;
let db = [];
let currentBlock = null;
let previewNextId = '';

const loadInitialVault = async () => {
    try {
        const v3 = localStorage.getItem('aeonCoreVault_v3');
        if (v3) {
            const parsed = JSON.parse(v3);
            if (parsed && parsed.enc) {
                isVaultLocked = true;
                db = [];
                updateShieldUI();
                return;
            }
            if (parsed) {
                const res = await decryptPayloadObject(parsed, getOrCreateDeviceEntropy());
                if (Array.isArray(res.items)) {
                    db = res.items;
                    if (!res.validSig) {
                        setTimeout(() => showToast('⚠ ВНИМАНИЕ: Обнаружена попытка модификации хранилища'), 600);
                    }
                    updateShieldUI();
                    return;
                }
            }
        }
        const legacyV2 = localStorage.getItem('aeonCoreVault_v2');
        const legacyV1 = localStorage.getItem('aeonCoreDb');
        if (legacyV2 || legacyV1) {
            if (legacyV2) {
                const p2 = JSON.parse(legacyV2);
                if (p2 && p2.enc) {
                    isVaultLocked = true;
                    db = [];
                    updateShieldUI();
                    return;
                }
            }
            if (legacyV1) {
                const items = JSON.parse(legacyV1);
                if (Array.isArray(items)) {
                    db = items;
                    localStorage.removeItem('aeonCoreDb');
                    await persistVault();
                }
            }
        }
    } catch (e) {
        db = [];
        setTimeout(() => showToast('Не удалось открыть локальный архив: данные повреждены или браузер ограничил хранилище'), 300);
    }
    updateShieldUI();
};

window.setVaultPassphrase = async () => {
    const inp = document.getElementById('vault-new-pass');
    if (!inp) return;
    const val = inp.value.trim();
    if (val.length < 4) {
        showToast('Пароль сейфа должен содержать минимум 4 символа');
        inp.focus();
        return;
    }
    const previous = vaultPassphrase;
    vaultPassphrase = val;
    isVaultLocked = false;
    try {
        await persistVault();
        drawLib();
        closeModal();
        showToast('Мастер-пароль установлен • Сейф зашифрован AES-256-GCM');
    } catch (err) {
        vaultPassphrase = previous;
        showToast('Не удалось зашифровать сейф: требуется браузер с поддержкой Web Crypto');
    }
};

window.unlockVaultWithPassphrase = async () => {
    const inp = document.getElementById('vault-modal-unlock') || document.getElementById('vault-unlock-input');
    if (!inp) return;
    const pass = inp.value.trim();
    if (!pass) {
        showToast('Введите мастер-пароль');
        inp.focus();
        return;
    }
    try {
        const raw = JSON.parse(localStorage.getItem('aeonCoreVault_v3') || '{}');
        const res = await decryptPayloadObject(raw, pass);
        if (!Array.isArray(res.items)) throw new Error('bad');
        db = res.items;
        vaultPassphrase = pass;
        isVaultLocked = false;
        updateShieldUI();
        drawLib();
        draw();
        if (isModalOpen()) closeModal();
        showToast(res.validSig ? `Сейф открыт • Записей: ${db.length}` : 'Сейф открыт, но контрольная метка не совпала');
    } catch (e) {
        showToast('Неверный мастер-пароль или повреждённый файл сейфа');
        inp.select();
    }
};

window.clearVaultPassphrase = async () => {
    if (isVaultLocked) {
        showToast('Сначала расшифруйте сейф паролем');
        return;
    }
    const previous = vaultPassphrase;
    vaultPassphrase = '';
    try {
        await persistVault();
        closeModal();
        showToast('Мастер-пароль снят • Данные защищены ключом этого браузера');
    } catch (err) {
        vaultPassphrase = previous;
        showToast('Не удалось изменить настройки шифрования');
    }
};

window.lockVault = () => {
    if (!vaultPassphrase) {
        showToast('Сначала установите мастер-пароль');
        return;
    }
    isVaultLocked = true;
    db = [];
    vaultPassphrase = '';
    updateShieldUI();
    closeModal();
    drawLib();
    draw();
    showToast('Сейф заблокирован • Данные скрыты до ввода пароля');
};

const copyText = async (value, successMessage) => {
    const textValue = String(value ?? '');
    try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(textValue);
        } else {
            throw new Error('clipboard API unavailable');
        }
        showToast(successMessage);
        return true;
    } catch (err) {
        try {
            const field = document.createElement('textarea');
            field.value = textValue;
            field.setAttribute('readonly', '');
            field.style.position = 'fixed';
            field.style.opacity = '0';
            document.body.appendChild(field);
            field.select();
            const copied = document.execCommand('copy');
            field.remove();
            if (copied) {
                showToast(successMessage);
                return true;
            }
        } catch (fallbackError) {}
        showToast('Браузер запретил копирование — выделите и скопируйте текст вручную');
        return false;
    }
};

window.copyArchiveLink = (id) => {
    const url = `${location.href.split('#')[0]}#${encodeURIComponent(id)}`;
    return copyText(url,aeonCoreText(`Ссылка на блок #${id} скопирована`,`Link to block #${id} copied`,`Посилання на блок #${id} скопійовано`));
};

window.copyLink = () => {
    if (!currentBlock) return;
    return copyText(location.href,aeonCoreText(`Ссылка скопирована • #${currentBlock.id}`,`Link copied • #${currentBlock.id}`,`Посилання скопійовано • #${currentBlock.id}`));
};

window.copyCurrentBlock = () => {
    if (!currentBlock) return;
    const q = currentBlock;
    const full = [
        '«' + q.text + '»',
        '— ' + q.author,
        '',
        aeonCoreText('Школа','School','Напрям') + ': ' + q.domain + ' | ' + aeonCoreText('Архетип','Archetype','Архетип') + ': ' + q.archetype,
        aeonCoreText('Системный анализ контекста','Systems context analysis','Системний аналіз контексту') + ': ' + q.explanation,
        '',
        aeonCoreText('Диалектическая триада','Dialectical triad','Діалектична тріада') + ': ' + q.dialectic,
        aeonCoreText('Феноменологический срез','Phenomenological view','Феноменологічний зріз') + ': ' + q.phenomenology,
        q.corollary,
        '',
        q.axiom,
        aeonCoreText('Манифест','Manifesto','Маніфест') + ': ' + q.manifest,
        '',
        aeonCoreText('Прямая ссылка','Direct link','Пряме посилання') + ': ' + location.href,
        '[⟁ AEON CORE • ID: #' + q.id + ' (' + q.id.length + ' ' + aeonCoreText('симв.','chars','симв.') + ') • SIG: ' + q.sig + ']'
    ].join('\n');
    return copyText(full + '\n\n' + philosophyContextPlainText(q),aeonCoreText('Весь философский трактат и ссылка скопированы','The complete essay and link were copied','Повний трактат і посилання скопійовано'));
};

window.toggleThesisSummary = () => {
    const panel = document.getElementById('aeon-thesis-summary');
    const button = document.querySelector('#core-render .aeon-thesis-trigger');
    if (!panel || !currentBlock) return showToast(aeonCoreText('Сначала создайте смысловой блок','Create a Core block first','Спочатку створіть смисловий блок'));
    if (!panel.hidden) {
        panel.hidden = true;
        button?.setAttribute('aria-expanded', 'false');
        return;
    }
    const q = currentBlock;
    const compact = (value, limit) => {
        const valueText = String(value || '').replace(/\s+/g, ' ').trim();
        if (valueText.length <= limit) return valueText;
        const cut = valueText.slice(0, limit);
        const boundary = cut.lastIndexOf(' ');
        return `${(boundary > limit * .65 ? cut.slice(0, boundary) : cut).trim()}…`;
    };
    const items = [
        [aeonCoreText('ГЛАВНЫЙ ТЕЗИС','MAIN THESIS','ГОЛОВНА ТЕЗА'),compact(q.text,360)],
        [aeonCoreText('КОНТЕКСТ','CONTEXT','КОНТЕКСТ'),compact(q.explanation,520)],
        [aeonCoreText('КЛЮЧЕВОЕ ПРОТИВОРЕЧИЕ','CENTRAL TENSION','КЛЮЧОВА СУПЕРЕЧНІСТЬ'),compact(q.dialectic,460)],
        [aeonCoreText('ВЫВОД','TAKEAWAY','ВИСНОВОК'),compact(q.corollary,420)]
    ];
    panel.innerHTML = `<div class="aeon-thesis-heading"><div><span class="exp-label">${aeonCoreText('КРАТКАЯ СТРУКТУРА','QUICK STRUCTURE','КОРОТКА СТРУКТУРА')}</span><strong>${aeonCoreText('Основные идеи текущего блока','Key ideas in the current block','Ключові ідеї поточного блока')}</strong></div><button type="button" class="aeon-thesis-close" onclick="toggleThesisSummary()" aria-label="${aeonCoreText('Закрыть сводку','Close summary','Закрити підсумок')}">×</button></div><div class="aeon-thesis-grid">${items.map(([label, value]) => `<article class="aeon-thesis-item"><span>${escapeHtml(label)}</span><p>${escapeHtml(value || aeonCoreText('Нет отдельного фрагмента для этого раздела.','No separate passage is available for this section.','Для цього розділу немає окремого фрагмента.'))}</p></article>`).join('')}</div><div class="aeon-thesis-actions"><span>${aeonCoreText('Сводка составлена из текущего материала AEON CORE','This summary is based on the current AEON CORE material','Підсумок сформовано з поточного матеріалу AEON CORE')}</span><button type="button" class="btn" onclick="copyThesisSummary()">${aeonCoreText('КОПИРОВАТЬ СВОДКУ','COPY SUMMARY','КОПІЮВАТИ ПІДСУМОК')}</button></div>`;
    panel.hidden = false;
    button?.setAttribute('aria-expanded', 'true');
};

window.copyThesisSummary = () => {
    if (!currentBlock) return showToast(aeonCoreText('Сначала создайте смысловой блок','Create a Core block first','Спочатку створіть смисловий блок'));
    const q = currentBlock;
    const summary = [
        'AEON CORE • ' + aeonCoreText('КРАТКАЯ СВОДКА','QUICK SUMMARY','КОРОТКИЙ ПІДСУМОК'),
        '',
        aeonCoreText('ГЛАВНЫЙ ТЕЗИС','MAIN THESIS','ГОЛОВНА ТЕЗА'),
        q.text,
        '',
        aeonCoreText('КОНТЕКСТ','CONTEXT','КОНТЕКСТ'),
        q.explanation,
        '',
        aeonCoreText('КЛЮЧЕВОЕ ПРОТИВОРЕЧИЕ','CENTRAL TENSION','КЛЮЧОВА СУПЕРЕЧНІСТЬ'),
        q.dialectic,
        '',
        aeonCoreText('ВЫВОД','TAKEAWAY','ВИСНОВОК'),
        q.corollary,
        '',
        'ID: ' + q.id + ' • SIG: ' + q.sig
    ].join('\n');
    return copyText(summary,aeonCoreText('Краткая сводка скопирована','Quick summary copied','Короткий підсумок скопійовано'));
};

window.shareAPI = async () => {
    if (!currentBlock) return;
    const shareData = {
        title: `AEON CORE • #${currentBlock.id}`,
        text: `«${currentBlock.text}» — ${currentBlock.author} [SIG:${currentBlock.sig.slice(0, 12)}]`,
        url: location.href
    };
    if (navigator.share && (!navigator.canShare || navigator.canShare(shareData))) {
        try {
            await navigator.share(shareData);
            showToast('Ссылка передана в меню общего доступа');
            return;
        } catch (err) {
            if (err && err.name === 'AbortError') return;
        }
    }
    await copyLink();
};

window.downloadPoster = () => {
    if (!currentBlock) return;
    const artCanvas = document.getElementById('main-art-canvas');
    if (!artCanvas) return;

    const out = document.createElement('canvas');
    out.width = 1000;
    out.height = 1250;
    const ctx = out.getContext('2d');

    ctx.drawImage(artCanvas, 0, 0, 1000, 1250);

    const fade = ctx.createLinearGradient(0, 240, 0, 1250);
    fade.addColorStop(0, 'rgba(0,0,0,0)');
    fade.addColorStop(0.28, 'rgba(0,0,0,0.78)');
    fade.addColorStop(1, 'rgba(0,0,0,0.97)');
    ctx.fillStyle = fade;
    ctx.fillRect(0, 240, 1000, 1010);

    const fullText = `«${currentBlock.text}»`;
    const fontSize = fullText.length > 360 ? 22 : (fullText.length > 260 ? 25 : 30);
    const lineHeight = Math.round(fontSize * 1.38);

    ctx.fillStyle = '#ffffff';
    ctx.font = `600 ${fontSize}px Georgia, serif`;
    const words = fullText.split(' ');
    let line = '';
    const lines = [];
    for (let n = 0; n < words.length; n++) {
        const testLine = line + words[n] + ' ';
        if (ctx.measureText(testLine).width > 860 && n > 0) {
            lines.push(line.trim());
            line = words[n] + ' ';
        } else {
            line = testLine;
        }
    }
    lines.push(line.trim());

    let startY = Math.max(360, 1065 - (lines.length * lineHeight));
    lines.forEach(l => {
        ctx.fillText(l, 70, startY);
        startY += lineHeight;
    });

    ctx.fillStyle = currentBlock.ac;
    ctx.font = 'italic 23px Georgia, serif';
    ctx.fillText(`— ${currentBlock.author}  •  ${currentBlock.domain}`, 70, startY + 14);

    ctx.fillStyle = 'rgba(255,255,255,0.62)';
    ctx.font = '13px monospace';
    ctx.fillText(`AEON CORE © 2026–2027 | URI:#${currentBlock.id} | SIG:${currentBlock.sig}`, 70, 1198);

    const a = document.createElement('a');
    a.href = out.toDataURL('image/png');
    a.download = `AEON_CORE_${currentBlock.id}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showToast('Подписанный постер PNG сохранён');
};

const zenReaderStorageKey='aeon_core_zen_reader_preferences_v1';
const zenReaderPreferences=(()=>{
    try{
        const value=JSON.parse(localStorage.getItem(zenReaderStorageKey)||'{}');
        return {
            fontSize:Number.isFinite(value.fontSize)?Math.min(30,Math.max(16,value.fontSize)):21,
            lineHeight:Number.isFinite(value.lineHeight)?Math.min(2.15,Math.max(1.45,value.lineHeight)):1.78,
            width:Number.isFinite(value.width)?Math.min(1040,Math.max(620,value.width)):820
        };
    }catch(error){return {fontSize:21,lineHeight:1.78,width:820};}
})();
let zenReaderPanel=null;
let zenReaderContent=null;
let zenReaderStatus=null;
const zenReaderText=()=>{
    const studioText=document.getElementById('studio-output')?.value?.trim();
    if(studioText)return studioText;
    if(!currentBlock)return aeonCoreText('Создайте смысловой блок или материал Студии, чтобы читать его здесь.','Create a Core block or Studio material to read here.','Створіть смисловий блок або матеріал Студії, щоб читати його тут.');
    const q=currentBlock;
    return [q.text,q.explanation,q.dialectic,q.phenomenology,q.corollary,q.axiom,q.manifest,typeof philosophyContextPlainText==='function'?philosophyContextPlainText(q):''].filter(Boolean).join('\n\n');
};
const saveZenReaderPreferences=()=>{
    try{localStorage.setItem(zenReaderStorageKey,JSON.stringify(zenReaderPreferences));}catch(error){}
};
const applyZenReaderPreferences=()=>{
    if(!zenReaderPanel)return;
    zenReaderPanel.style.setProperty('--zen-reader-font',zenReaderPreferences.fontSize+'px');
    zenReaderPanel.style.setProperty('--zen-reader-line',String(zenReaderPreferences.lineHeight));
    zenReaderPanel.style.setProperty('--zen-reader-width',zenReaderPreferences.width+'px');
    const sizeLabel=zenReaderPanel.querySelector('[data-zen-reader-size]');
    const lineLabel=zenReaderPanel.querySelector('[data-zen-reader-line]');
    if(sizeLabel)sizeLabel.textContent=zenReaderPreferences.fontSize+' px';
    if(lineLabel)lineLabel.textContent=zenReaderPreferences.lineHeight.toFixed(2);
};
const updateZenReaderLanguage=()=>{
    if(!zenReaderPanel)return;
    const language=aeonCoreLanguage();
    const labels=language==='en'?{
        title:'ZEN READING SPACE',subtitle:'A quiet page for focused reading',
        smaller:'Smaller type',larger:'Larger type',line:'Line spacing',width:'Reading width',
        copy:'Copy text',download:'Download TXT',exit:'Return to workspace',
        status:'Local reading view • Your text stays in this browser'
    }:language==='uk'?{
        title:'ПРОСТІР ДЗЕН-ЧИТАННЯ',subtitle:'Спокійна сторінка для зосередженого читання',
        smaller:'Зменшити шрифт',larger:'Збільшити шрифт',line:'Міжрядковий інтервал',width:'Ширина читання',
        copy:'Копіювати текст',download:'Завантажити TXT',exit:'Повернутися до робочого простору',
        status:'Локальний режим читання • Текст залишається в цьому браузері'
    }:{
        title:'ПРОСТРАНСТВО ДЗЕН-ЧТЕНИЯ',subtitle:'Спокойная страница для сосредоточенного чтения',
        smaller:'Уменьшить шрифт',larger:'Увеличить шрифт',line:'Межстрочный интервал',width:'Ширина чтения',
        copy:'Копировать текст',download:'Скачать TXT',exit:'Вернуться в рабочее пространство',
        status:'Локальный режим чтения • Текст остаётся в этом браузере'
    };
    zenReaderPanel.querySelector('#aeon-zen-reader-title').textContent=labels.title;
    zenReaderPanel.querySelector('#aeon-zen-reader-subtitle').textContent=labels.subtitle;
    for(const [action,label] of Object.entries({smaller:labels.smaller,larger:labels.larger,line:labels.line,width:labels.width})){
        const button=zenReaderPanel.querySelector('[data-zen-reader-action="'+action+'"]');
        if(button)button.setAttribute('aria-label',label);
    }
    for(const [action,label] of Object.entries({copy:labels.copy,download:labels.download,exit:labels.exit})){
        const button=zenReaderPanel.querySelector('[data-zen-reader-action="'+action+'"]');
        if(button)button.textContent=label;
    }
    if(zenReaderStatus&&!zenReaderStatus.dataset.message)zenReaderStatus.textContent=labels.status;
};
const refreshZenReader=()=>{
    if(!zenReaderPanel)return;
    zenReaderContent.textContent=zenReaderText();
    applyZenReaderPreferences();
    updateZenReaderLanguage();
};
const setZenReaderStatus=message=>{
    if(!zenReaderStatus)return;
    zenReaderStatus.dataset.message='true';
    zenReaderStatus.textContent=message;
    clearTimeout(setZenReaderStatus.timer);
    setZenReaderStatus.timer=setTimeout(()=>{
        if(!zenReaderStatus)return;
        delete zenReaderStatus.dataset.message;
        updateZenReaderLanguage();
    },2800);
};
const ensureZenReader=()=>{
    if(zenReaderPanel)return zenReaderPanel;
    const english=window.AEON_LANG==='en';
    const panel=document.createElement('section');
    panel.id='aeon-zen-reader';
    panel.className='aeon-zen-reader';
    panel.setAttribute('role','region');
    panel.setAttribute('aria-labelledby','aeon-zen-reader-title');
    panel.setAttribute('aria-hidden','true');
    const toolbar=document.createElement('div');
    toolbar.className='aeon-zen-reader-toolbar';
    const heading=document.createElement('div');
    heading.className='aeon-zen-reader-heading';
    const title=document.createElement('strong');
    title.id='aeon-zen-reader-title';
    const subtitle=document.createElement('span');
    subtitle.id='aeon-zen-reader-subtitle';
    heading.append(title,subtitle);
    const controls=document.createElement('div');
    controls.className='aeon-zen-reader-controls';
    const makeButton=(action,label,aria)=>{
        const button=document.createElement('button');
        button.type='button';
        button.className='aeon-zen-reader-button';
        button.dataset.zenReaderAction=action;
        button.textContent=label;
        button.setAttribute('aria-label',aria||label);
        controls.append(button);
        return button;
    };
    makeButton('smaller','A−',english?'Smaller type':'Уменьшить шрифт');
    makeButton('larger','A+',english?'Larger type':'Увеличить шрифт');
    makeButton('line','↕',english?'Change line spacing':'Изменить межстрочный интервал');
    makeButton('width','↔',english?'Change reading width':'Изменить ширину чтения');
    makeButton('copy',english?'Copy text':'Копировать текст');
    makeButton('download',english?'Download TXT':'Скачать TXT');
    makeButton('exit',english?'Return to workspace':'Вернуться в рабочее пространство');
    toolbar.append(heading,controls);
    const metrics=document.createElement('div');
    metrics.className='aeon-zen-reader-metrics';
    const fontValue=document.createElement('span');
    fontValue.dataset.zenReaderSize='true';
    const lineValue=document.createElement('span');
    lineValue.dataset.zenReaderLine='true';
    metrics.append(fontValue,lineValue);
    const body=document.createElement('div');
    body.className='aeon-zen-reader-body';
    const article=document.createElement('article');
    article.id='aeon-zen-reader-content';
    article.className='aeon-zen-reader-content';
    article.tabIndex=0;
    article.setAttribute('role','document');
    zenReaderContent=article;
    const status=document.createElement('div');
    status.className='aeon-zen-reader-status';
    status.setAttribute('role','status');
    status.setAttribute('aria-live','polite');
    zenReaderStatus=status;
    body.append(article,status);
    panel.append(toolbar,metrics,body);
    panel.addEventListener('click',async event=>{
        const button=event.target.closest('[data-zen-reader-action]');
        if(!button)return;
        const action=button.dataset.zenReaderAction;
        if(action==='smaller')zenReaderPreferences.fontSize=Math.max(16,zenReaderPreferences.fontSize-1);
        if(action==='larger')zenReaderPreferences.fontSize=Math.min(30,zenReaderPreferences.fontSize+1);
        if(action==='line')zenReaderPreferences.lineHeight=zenReaderPreferences.lineHeight>=2.1?1.45:Math.round((zenReaderPreferences.lineHeight+.15)*100)/100;
        if(action==='width')zenReaderPreferences.width=zenReaderPreferences.width>=1000?620:zenReaderPreferences.width+140;
        if(['smaller','larger','line','width'].includes(action)){
            saveZenReaderPreferences();
            applyZenReaderPreferences();
            return;
        }
        if(action==='copy'){
            const value=zenReaderContent.textContent||'';
            const ok=await copyText(value,aeonCoreText('Текст для чтения скопирован','Reading text copied','Текст для читання скопійовано'));
            setZenReaderStatus(ok?aeonCoreText('Текст скопирован в буфер','Text copied to clipboard','Текст скопійовано до буфера'):aeonCoreText('Копирование недоступно','Copy is unavailable','Копіювання недоступне'));
            return;
        }
        if(action==='download'){
            const value=zenReaderContent.textContent||'';
            if(!value.trim())return;
            const blob=new Blob([value],{type:'text/plain;charset=utf-8'});
            const url=URL.createObjectURL(blob);
            const link=document.createElement('a');
            link.href=url;
            link.download='AEON_CORE_ZEN_READING.txt';
            document.body.append(link);
            link.click();
            link.remove();
            setTimeout(()=>URL.revokeObjectURL(url),1000);
            setZenReaderStatus(aeonCoreText('Текст для чтения сохранён','Reading text exported','Текст для читання збережено'));
            return;
        }
        if(action==='exit')window.toggleZen(false);
    });
    document.body.append(panel);
    zenReaderPanel=panel;
    applyZenReaderPreferences();
    updateZenReaderLanguage();
    refreshZenReader();
    return panel;
};
window.addEventListener('aeon:studio-generated',refreshZenReader);
window.addEventListener('aeon:core-rendered',refreshZenReader);
window.addEventListener('aeon:languagechange',updateZenReaderLanguage);

window.toggleZen = force => {
    const next = typeof force === 'boolean' ? force : !zen;
    if (next === zen) return;
    if (next) zenReturnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (next) ensureZenReader();
    zen = next;
    document.body.classList.toggle('zen-mode', zen);
    document.documentElement.classList.toggle('aeon-zen-active', zen);
    const exit = document.getElementById('zen-exit');
    const toggleButtons = document.querySelectorAll('[data-zen-toggle]');
    if (exit) {
        exit.setAttribute('aria-hidden', String(!zen));
        exit.tabIndex = zen ? 0 : -1;
    }
    if (zenReaderPanel) zenReaderPanel.setAttribute('aria-hidden', String(!zen));
    if (zen) refreshZenReader();
    toggleButtons.forEach(button => {
        button.setAttribute('aria-pressed', String(zen));
        button.setAttribute('aria-label',zen?aeonCoreText('Выйти из режима фокусировки','Exit Zen focus mode','Вийти з режиму зосередження'):aeonCoreText('Включить режим фокусировки','Enter Zen focus mode','Увімкнути режим зосередження'));
    });
    if (zen) {
        requestAnimationFrame(() => {
            const activeExit = document.getElementById('zen-exit');
            if (zen && activeExit) activeExit.focus({preventScroll:true});
        });
    } else {
        const target = zenReturnFocus && zenReturnFocus.isConnected ? zenReturnFocus : document.querySelector('[data-zen-toggle]');
        if (target && typeof target.focus === 'function') target.focus({preventScroll:true});
        zenReturnFocus = null;
    }
    window.dispatchEvent(new CustomEvent('aeon:zenchange',{detail:{active:zen}}));
    showToast(zen
        ? aeonCoreText('Режим Дзен включён • Нажмите Z или Esc для возврата','Zen focus mode enabled • Press Z or Escape to return','Режим Дзен увімкнено • Натисніть Z або Esc, щоб повернутися')
        : aeonCoreText('Полный интерфейс восстановлен','Full workspace restored','Повний інтерфейс відновлено'));
};

const containZenReaderFocus = event => {
    if (!zen || event.key !== 'Tab' || !zenReaderPanel) return;
    const exit = document.getElementById('zen-exit');
    const candidates = [exit, ...zenReaderPanel.querySelectorAll('button:not([disabled]), [tabindex="0"]')];
    const focusable = candidates.filter(element => element && element.getClientRects().length && element.getAttribute('aria-hidden') !== 'true');
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;
    if (event.shiftKey && (active === first || !focusable.includes(active))) {
        event.preventDefault();
        last.focus({preventScroll:true});
    } else if (!event.shiftKey && (active === last || !focusable.includes(active))) {
        event.preventDefault();
        first.focus({preventScroll:true});
    }
};

document.addEventListener('keydown',containZenReaderFocus,true);

window.toggleSave = async (id) => {
    if (isVaultLocked) {
        showToast('Сейф заблокирован • Откройте «Сейф» и введите мастер-пароль');
        document.getElementById('archive').scrollIntoView({ behavior: 'smooth' });
        return;
    }
    const i = db.findIndex(x => x.id === id);
    const previous = db.slice();
    if (i > -1) {
        db.splice(i, 1);
    } else {
        const item = buildData(id);
        item.savedAt = new Date().toISOString();
        item.url = `${location.href.split('#')[0]}#${id}`;
        db.push(item);
    }
    try {
        await persistVault();
        drawLib();
        draw();
        showToast(i > -1 ? 'Удалено из синтезированной памяти' : 'Сохранено в зашифрованный сейф');
    } catch (err) {
        db = previous;
        drawLib();
        draw();
        showToast('Не удалось сохранить: проверьте доступность хранилища браузера');
    }
};

window.delFromLib = async (id) => {
    if (isVaultLocked) return;
    const previous = db.slice();
    db = db.filter(x => x.id !== id);
    try {
        await persistVault();
        drawLib();
        draw();
        showToast('Запись удалена из архива');
    } catch (err) {
        db = previous;
        drawLib();
        showToast('Не удалось обновить архив');
    }
};

window.clearArchive = async () => {
    if (!confirm(aeonCoreText('Безвозвратно удалить все записи и настройки пароля локального сейфа?','Permanently delete all entries and local vault password settings?','Безповоротно видалити всі записи й налаштування пароля локального сейфа?'))) return;
    try {
        db = [];
        vaultPassphrase = '';
        isVaultLocked = false;
        localStorage.removeItem('aeonCoreVault_v3');
        localStorage.removeItem('aeonCoreVault_v2');
        localStorage.removeItem('aeonCoreDb');
        updateShieldUI();
        drawLib();
        draw();
        if (isModalOpen()) closeModal();
        showToast('Локальный сейф очищен');
    } catch (err) {
        showToast('Браузер не разрешил очистить локальное хранилище');
    }
};

window.generateNew = () => {
    const n = previewNextId || genId();
    hist = hist.slice(0, pos + 1);
    hist.push(n);
    pos++;
    location.hash = n;
    if (!currentBlock) draw();
};

window.goBack = () => {
    if (pos > 0) {
        pos--;
        location.hash = hist[pos];
    }
};

window.goTo = (id) => {
    hist = hist.slice(0, pos + 1);
    hist.push(id);
    pos++;
    location.hash = id;
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

const downloadBlob = (blob, filename) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
};

window.exportEncryptedVault = async () => {
    if (isVaultLocked) return showToast('Сначала откройте сейф');
    if (!db.length) return showToast('Архив пуст');
    const pass = prompt(aeonCoreText('Задайте пароль для файла .AEON. Оставьте поле пустым, чтобы использовать ключ этого браузера:','Set a password for the .AEON file. Leave this field empty to use this browser key:','Задайте пароль для файла .AEON. Залиште поле порожнім, щоб використати ключ цього браузера:'));
    if (pass === null) return;
    try {
        const secret = pass.trim() || getOrCreateDeviceEntropy();
        const pkg = await encryptPayloadObject(db, secret, Boolean(pass.trim()));
        pkg.system = "AEON_CORE_ENCRYPTED_VAULT";
        pkg.exportedAt = new Date().toISOString();
        pkg.count = db.length;
        downloadBlob(new Blob([JSON.stringify(pkg, null, 2)], { type: 'application/json' }), `aeon_vault_encrypted_${Date.now()}.aeon`);
        showToast('Зашифрованный контейнер .AEON экспортирован');
    } catch (err) {
        showToast('Экспорт не выполнен: Web Crypto недоступен');
    }
};

window.exportJSON = () => {
    if (isVaultLocked) return showToast('Сначала откройте сейф');
    if (!db.length) return showToast('Архив пуст');
    const payload = {
        system: "AEON_CORE_SUBSYSTEM",
        version: "7.0",
        exportedAt: new Date().toISOString(),
        count: db.length,
        items: db
    };
    payload.checksum = computeSig(JSON.stringify(db));
    downloadBlob(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' }), `aeon_core_signed_memory_${Date.now()}.json`);
    showToast('Архив JSON экспортирован');
};

window.exportMarkdown = () => {
    if (isVaultLocked) return showToast('Сначала откройте сейф');
    if (!db.length) return showToast('Архив пуст');
    const lines = ['# AEON CORE — СИНТЕЗИРОВАННЫЙ ФИЛОСОФСКИЙ ТРАКТАТ\n'];
    db.forEach((raw, idx) => {
        const b = normaliseArchiveItem(raw);
        if (!b) return;
        lines.push(`## ${idx + 1}. Блок #${b.id} (${b.domain})`);
        lines.push(`> «${b.text}»\n> — *${b.author}*\n`);
        lines.push(`- **Архетип:** ${b.archetype}`);
        lines.push(`- **Системный анализ:** ${b.explanation}`);
        lines.push(`- **Диалектическая триада:** ${b.dialectic}`);
        lines.push(`- **Феноменологический срез:** ${b.phenomenology}`);
        lines.push(`- **Аксиома:** ${b.axiom}`);
        lines.push(`- **Цифровая подпись:** \`${b.sig}\`\n---\n`);
    });
    downloadBlob(new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' }), `AEON_PHILOSOPHY_DOSSIER_${Date.now()}.md`);
    showToast('Трактат сохранён в Markdown (.MD)');
};

window.importJSON = (e) => {
    const input = e && e.target;
    if (!input || isVaultLocked) {
        showToast('Сначала откройте сейф');
        if (input) input.value = '';
        return;
    }
    const file = input.files && input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onerror = () => {
        showToast('Не удалось прочитать выбранный файл');
        input.value = '';
    };
    reader.onload = async (ev) => {
        try {
            const parsed = JSON.parse(String(ev.target.result || ''));
            let items = [];
            if (Array.isArray(parsed)) {
                items = parsed;
            } else if (parsed && (parsed.cipher || parsed.data)) {
                let secret = getOrCreateDeviceEntropy();
                if (parsed.enc) {
                    const entered = prompt(aeonCoreText('Файл зашифрован. Введите пароль, который задавали при экспорте:','This file is encrypted. Enter the password used when exporting it:','Файл зашифровано. Введіть пароль, який ви задали під час експорту:'));
                    if (entered === null) return;
                    secret = entered.trim();
                    if (!secret) throw new Error('empty_password');
                }
                const dec = await decryptPayloadObject(parsed, secret);
                if (!dec.validSig) throw new Error('signature_mismatch');
                items = dec.items;
            } else if (parsed && Array.isArray(parsed.items)) {
                const expected = computeSig(JSON.stringify(parsed.items));
                if (parsed.checksum && parsed.checksum !== expected) throw new Error('checksum_mismatch');
                items = parsed.items;
            }
            if (!Array.isArray(items)) throw new Error('invalid_items');
            const existingIds = new Set(db.map(x => x && x.id).filter(Boolean));
            const fresh = [];
            for (const raw of items) {
                const item = normaliseArchiveItem(raw);
                if (!item || existingIds.has(item.id)) continue;
                existingIds.add(item.id);
                fresh.push(item);
            }
            if (!fresh.length) {
                showToast('Новых записей нет: файл пуст или все блоки уже в архиве');
                return;
            }
            const previous = db.slice();
            db = db.concat(fresh);
            try {
                await persistVault();
            } catch (err) {
                db = previous;
                throw err;
            }
            drawLib();
            draw();
            showToast(`Импортировано блоков: ${fresh.length}`);
        } catch (err) {
            const message = err && err.message === 'checksum_mismatch'
                ? 'Контрольная сумма JSON не совпадает — импорт отменён'
                : err && err.message === 'signature_mismatch'
                    ? 'Контрольная метка зашифрованного файла не совпадает'
                    : 'Ошибка чтения файла или пароля шифрования';
            showToast(message);
        } finally {
            input.value = '';
        }
    };
    reader.readAsText(file);
};

const normaliseArchiveItem = (raw) => {
    if (!raw || typeof raw !== 'object') return null;
    const id = String(raw.id || '');
    if (!/^[a-zA-Z0-9_-]{6,24}$/.test(id)) return null;
    const base = buildData(id);
    const out = { ...base };
    const textFields = ['text', 'explanation', 'dialectic', 'phenomenology', 'corollary', 'axiom', 'manifest', 'author', 'domain', 'archetype', 'archetypeDesc', 'subjectWord', 'motif', 'sig', 'link'];
    for (const key of textFields) {
        if (typeof raw[key] === 'string' && raw[key].length <= 12000) out[key] = raw[key];
    }
    const colorFields = ['bg', 'tx', 'txInv', 'ac', 'acHover', 'imgMix'];
    for (const key of colorFields) {
        if (typeof raw[key] === 'string' && window.CSS && CSS.supports('color', raw[key])) out[key] = raw[key];
    }
    if (Number.isFinite(Number(raw.hue))) out.hue = Number(raw.hue);
    if (Number.isInteger(Number(raw.archIdx)) && Number(raw.archIdx) >= 0 && Number(raw.archIdx) <= 15) out.archIdx = Number(raw.archIdx);
    if (typeof raw.mix === 'string' && ['source-over', 'multiply', 'screen', 'overlay', 'darken', 'lighten', 'color-dodge', 'color-burn', 'hard-light', 'soft-light', 'difference', 'exclusion'].includes(raw.mix)) out.mix = raw.mix;
    if (Number.isFinite(Number(raw.entropy))) out.entropy = String(raw.entropy).slice(0, 32);
    if (typeof raw.dark === 'boolean') out.dark = raw.dark;
    if (typeof raw.savedAt === 'string') out.savedAt = raw.savedAt.slice(0, 80);
    if (typeof raw.url === 'string') out.url = raw.url.slice(0, 2000);
    return out;
};

const drawLib = () => {
    updateShieldUI();
    document.getElementById('arc-counter').textContent = isVaultLocked ? '🔒' : db.length;
    const g = document.getElementById('archive-grid');
    const box = document.getElementById('archive-actions-box');
    const toolbar = document.getElementById('archive-toolbar');
    const searchInput = document.getElementById('archive-search');
    const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
    if (isVaultLocked) {
        box.style.display = 'none';
        toolbar.style.display = 'none';
        g.innerHTML = `
            <div class="vault-lock-box">
                <div style="font-size:38px;">🔒</div>
                <h3 style="letter-spacing:3px; text-transform:uppercase; font-family:var(--f-mono);">${aeonCoreText('Сейф зашифрован (AES-256-GCM)','Vault encrypted (AES-256-GCM)','Сейф зашифровано (AES-256-GCM)')}</h3>
                <p style="opacity:0.78; font-size:14px;">${aeonCoreText('Сохранённые философские блоки защищены мастер-паролем и ключом PBKDF2-SHA512. Введите ключ доступа для расшифровки.','Saved Core blocks are protected by a master password and a PBKDF2-SHA512 key. Enter the access password to decrypt them.','Збережені смислові блоки захищено майстер-паролем і ключем PBKDF2-SHA512. Введіть пароль доступу для розшифрування.')}</p>
                <input type="password" id="vault-unlock-input" class="vault-input" placeholder="${aeonCoreText('Введите пароль сейфа...','Enter the vault password...','Введіть пароль сейфа...')}" onkeydown="if(event.key==='Enter') unlockVaultWithPassphrase()">
                <div style="display:flex; gap:10px; width:100%; flex-wrap:wrap;">
                    <button class="btn btn-primary" style="flex:1;" onclick="unlockVaultWithPassphrase()">${aeonCoreText('Расшифровать сейф','Decrypt vault','Розшифрувати сейф')}</button>
                    <button class="btn btn-danger" onclick="clearArchive()">${aeonCoreText('Сбросить сейф','Reset vault','Скинути сейф')}</button>
                </div>
            </div>
        `;
        return;
    }
    if (!db.length) {
        g.innerHTML = '<div class="empty-archive"><h3>' + aeonCoreText('Пустота','Nothing here yet','Поки що порожньо') + '</h3><p>' + aeonCoreText('Сохраните смысловой блок или импортируйте резервную копию в локальную память.','Save a Core block or import a backup into local storage.','Збережіть смисловий блок або імпортуйте резервну копію до локального сховища.') + '</p></div>';
        box.style.display = 'flex';
        toolbar.style.display = 'none';
        return;
    }
    box.style.display = 'flex';
    toolbar.style.display = 'flex';
    const mapped = db.slice().reverse().map(raw => normaliseArchiveItem(raw)).filter(Boolean);
    const filtered = mapped.filter(i => {
        if (!query) return true;
        return i.text.toLowerCase().includes(query) ||
            i.author.toLowerCase().includes(query) ||
            i.id.toLowerCase().includes(query) ||
            i.archetype.toLowerCase().includes(query) ||
            i.subjectWord.toLowerCase().includes(query) ||
            i.domain.toLowerCase().includes(query);
    });
    if (!filtered.length) {
        g.innerHTML = '<div class="empty-archive"><h3>' + aeonCoreText('Нет совпадений','No matches','Збігів не знайдено') + '</h3><p>' + aeonCoreText('По запросу «','For “','За запитом «') + escapeHtml(query) + aeonCoreText('» в локальной памяти ничего не найдено.','” nothing was found in local storage.','» у локальному сховищі нічого не знайдено.') + '</p></div>';
        return;
    }
    g.innerHTML = filtered.map((i, idx) => `
        <div class="arch-card" style="background: ${escapeHtml(i.bg)}; color: ${escapeHtml(i.tx)}; animation-delay: ${Math.min(idx * 55, 500)}ms;" onclick="goTo('${i.id}')">
            <div class="arch-img-wrap"><canvas id="arch-canvas-${i.id}" width="420" height="260"></canvas></div>
            <div class="arch-text-wrap">
                <div class="arch-meta">
                    <span>#${escapeHtml(i.id)} (${i.id.length} ${aeonCoreText('симв.','chars','симв.')})</span>
                    <span>${escapeHtml(i.archetype)}</span>
                </div>
                <p style="font-family: var(--f-serif); font-size: 18.5px; line-height: 1.44; margin-bottom: 16px; overflow-wrap: break-word;">«${escapeHtml(i.text)}»</p>
                <p style="font-size: 13px; opacity: 0.8; text-align: right; margin-bottom: 18px; font-style: italic;">— ${escapeHtml(i.author)}</p>
                <div class="arch-card-btns">
                    <button class="btn" style="flex:1; background: rgba(0,0,0,0.25);" onclick="event.stopPropagation(); copyArchiveLink('${i.id}')">${aeonCoreText('Ссылка','Link','Посилання')}</button>
                    <button class="btn" style="flex:1; border-color: rgba(255,85,85,0.4); color: #ff5555; background: rgba(0,0,0,0.25);" onclick="event.stopPropagation(); delFromLib('${i.id}')">${aeonCoreText('Удалить','Delete','Видалити')}</button>
                </div>
            </div>
        </div>
    `).join('');
    filtered.forEach(i => {
        const canvas = document.getElementById('arch-canvas-' + i.id);
        if (canvas) renderProceduralArt(canvas, i);
    });
};


const visualMotifInsights = {
    mandala: {
        label: 'Радиальная симметрия',
        form: 'Центр композиции собирает вокруг себя повторяющиеся элементы. Равновесие возникает из соотношения ядра, ритма и окружающих уровней.',
        meaning: 'Мандала связывает отдельные фрагменты в целое и показывает, как порядок может возникать из множества самостоятельных частей.'
    },
    neural: {
        label: 'Сеть взаимосвязей',
        form: 'Узлы, линии и пересечения образуют карту влияний. Важен не отдельный элемент, а характер связи между элементами системы.',
        meaning: 'Нейронная структура раскрывает тему как взаимодействие сигналов, памяти, опыта и точек принятия решения.'
    },
    prism: {
        label: 'Преломление перспективы',
        form: 'Грани и пересекающиеся контуры разделяют единый поток на несколько направлений. Каждый угол открывает отдельный слой наблюдения.',
        meaning: 'Призма символизирует множественность интерпретаций и возможность увидеть сложное явление через разные оптические и смысловые рамки.'
    },
    singularity: {
        label: 'Центр притяжения',
        form: 'Композиция стягивает взгляд к плотному ядру, а окружающее пространство подчёркивает масштаб, дистанцию и границу видимого.',
        meaning: 'Сингулярность обозначает предел привычных измерений и точку, в которой исходная тема приобретает предельную концентрацию.'
    },
    astrolabe: {
        label: 'Координаты времени',
        form: 'Кольца, дуги и меридианы формируют систему отсчёта. Пересечение траекторий соединяет разные интервалы в единую карту.',
        meaning: 'Астролябия представляет знание как навигацию: наблюдатель определяет положение идеи относительно времени, опыта и направления движения.'
    },
    lemniscate: {
        label: 'Цикл и непрерывность',
        form: 'Перекрещивающиеся траектории создают непрерывное движение между двумя полюсами, не фиксируя окончательную точку завершения.',
        meaning: 'Лемниската раскрывает взаимное превращение противоположностей и повторяющееся обновление смысла.'
    },
    hypercube: {
        label: 'Многомерная проекция',
        form: 'Наложенные плоскости и геометрические каркасы показывают несколько уровней структуры одновременно.',
        meaning: 'Гиперкуб символизирует сложность восприятия: одна и та же идея меняет очертания при переходе к другой системе координат.'
    },
    triangle: {
        label: 'Триада равновесия',
        form: 'Три опорные точки образуют устойчивую систему отношений, в которой положение каждой вершины зависит от двух остальных.',
        meaning: 'Треугольная структура выражает связь тезиса, противоречия и синтеза, а также поиск устойчивости между разными силами.'
    }
};

const buildVisualCaption = q => {
    if (window.AEON_LANG === 'en') {
        const insights = {
            mandala:{label:'Radial symmetry',form:'The central form gathers repeating elements around itself. Balance emerges from the relationship between the core, rhythm, and surrounding layers.',meaning:'The mandala connects separate fragments into a whole and shows how order can emerge from many independent parts.'},
            neural:{label:'Network of relationships',form:'Nodes, lines, and intersections form a map of influence. The connection between elements matters more than any single node.',meaning:'A neural structure presents the subject as an interaction of signals, memory, experience, and decision points.'},
            prism:{label:'Refraction of perspective',form:'Facets and intersecting contours divide one stream into several directions. Each angle reveals a different layer of observation.',meaning:'The prism represents multiple interpretations and the possibility of viewing a complex subject through different frames.'},
            singularity:{label:'Center of attraction',form:'The composition draws attention toward a dense core, while the surrounding space emphasizes scale, distance, and the edge of visibility.',meaning:'A singularity marks the limits of familiar measurements and a point where the initial subject reaches a high concentration.'},
            astrolabe:{label:'Coordinates of time',form:'Rings, arcs, and meridians create a reference system. Intersecting paths connect different intervals in one map.',meaning:'The astrolabe presents knowledge as navigation: an observer locates an idea in relation to time, experience, and direction.'},
            lemniscate:{label:'Cycle and continuity',form:'Crossing paths create continuous movement between two poles without fixing a final endpoint.',meaning:'The lemniscate represents the mutual transformation of opposites and the renewal of meaning.'},
            hypercube:{label:'Multidimensional projection',form:'Overlapping planes and geometric frames reveal several structural levels at the same time.',meaning:'The hypercube symbolizes the complexity of perception: one idea changes shape when viewed from another coordinate system.'},
            triangle:{label:'Triad of balance',form:'Three anchor points create a stable system in which each vertex depends on the other two.',meaning:'The triangular structure expresses the relationship between thesis, contradiction, and synthesis.'}
        };
        const insight = insights[q.motif] || insights.mandala;
        const subject = escapeHtml(q.subjectWord);
        const domain = escapeHtml(q.domain);
        const archetype = escapeHtml(q.archetype);
        const description = escapeHtml(q.archetypeDesc);
        const quote = escapeHtml(q.text.length > 190 ? q.text.slice(0,187).trim() + '…' : q.text);
        return '<span class="visual-caption-tag">COMPOSITION KEY • ' + domain + ' • ' + archetype + '</span>' +
            '<p>' + description + '</p>' +
            '<div class="visual-context-grid">' +
            '<div class="visual-context-item"><span>Compositional principle</span><p><strong>' + insight.label + '.</strong> ' + insight.form + '</p></div>' +
            '<div class="visual-context-item"><span>Symbolic layer</span><p>' + insight.meaning + '</p></div>' +
            '<div class="visual-context-item"><span>Topical connection</span><p>The image interprets “' + subject + '” within the field of “' + domain + '”. Geometry turns an abstract subject into a system of visual relationships, accents, and directions.</p></div>' +
            '<div class="visual-context-item"><span>How to read the image</span><p>Begin with the central form, then follow repetitions, breaks, and lines connecting separate parts. This reveals the movement from the initial idea toward its internal tensions.</p></div>' +
            '</div><div class="visual-context-quote">“' + quote + '”</div>';
    }
    if (window.AEON_LANG === 'uk' || document.documentElement.lang === 'uk') {
        const insights = {
            mandala:{label:'Радіальна симетрія',form:'Центральна форма об’єднує повторювані елементи навколо себе. Рівновага виникає зі співвідношення ядра, ритму та навколишніх шарів.',meaning:'Мандала поєднує окремі фрагменти в ціле й показує, як порядок може виникати з багатьох самостійних частин.'},
            neural:{label:'Мережа взаємозв’язків',form:'Вузли, лінії та перетини утворюють карту впливів. Важливий не окремий елемент, а характер зв’язку між елементами системи.',meaning:'Нейронна структура розкриває тему як взаємодію сигналів, пам’яті, досвіду та точок ухвалення рішень.'},
            prism:{label:'Заломлення перспективи',form:'Грані й контури, що перетинаються, розділяють єдиний потік на кілька напрямків. Кожен кут відкриває окремий рівень спостереження.',meaning:'Призма символізує множинність інтерпретацій і можливість розглядати складне явище крізь різні оптичні та смислові рамки.'},
            singularity:{label:'Центр тяжіння',form:'Композиція спрямовує погляд до щільного ядра, а навколишній простір підкреслює масштаб, відстань і межу видимого.',meaning:'Сингулярність позначає межу звичних вимірювань і точку, у якій початкова тема набуває граничної концентрації.'},
            astrolabe:{label:'Координати часу',form:'Кільця, дуги та меридіани формують систему координат. Перетин траєкторій поєднує різні інтервали в єдину карту.',meaning:'Астролябія представляє знання як навігацію: спостерігач визначає положення ідеї відносно часу, досвіду та напрямку руху.'},
            lemniscate:{label:'Цикл і безперервність',form:'Траєкторії, що перетинаються, створюють безперервний рух між двома полюсами без фіксованої кінцевої точки.',meaning:'Лемніската розкриває взаємне перетворення протилежностей і повторне оновлення сенсу.'},
            hypercube:{label:'Багатовимірна проєкція',form:'Накладені площини й геометричні каркаси показують кілька рівнів структури одночасно.',meaning:'Гіперкуб символізує складність сприйняття: та сама ідея змінює обриси під час переходу до іншої системи координат.'},
            triangle:{label:'Тріада рівноваги',form:'Три опорні точки утворюють стійку систему відносин, у якій положення кожної вершини залежить від двох інших.',meaning:'Трикутна структура виражає зв’язок тези, суперечності та синтезу, а також пошук стійкості між різними силами.'}
        };
        const insight=insights[q.motif]||insights.mandala;
        const subject=escapeHtml(q.subjectWord);
        const domain=escapeHtml(q.domain);
        const archetype=escapeHtml(q.archetype);
        const description=escapeHtml(q.archetypeDesc);
        const quote=escapeHtml(q.text.length>190?q.text.slice(0,187).trim()+'…':q.text);
        return '<span class="visual-caption-tag">КЛЮЧ ДО КОМПОЗИЦІЇ • '+domain+' • '+archetype+'</span>'+
            '<p>'+description+'</p>'+
            '<div class="visual-context-grid">'+
            '<div class="visual-context-item"><span>Композиційний принцип</span><p><strong>'+insight.label+'.</strong> '+insight.form+'</p></div>'+
            '<div class="visual-context-item"><span>Символічний шар</span><p>'+insight.meaning+'</p></div>'+
            '<div class="visual-context-item"><span>Тематичний зв’язок</span><p>Образ інтерпретує поняття «'+subject+'» у смисловому полі «'+domain+'». Геометрія перетворює абстрактну тему на систему візуальних зв’язків, акцентів і напрямків.</p></div>'+
            '<div class="visual-context-item"><span>Як читати зображення</span><p>Почніть із центральної форми, а потім простежте за повтореннями, розривами та лініями, що поєднують окремі частини. Так розкривається рух від початкової ідеї до її внутрішніх суперечностей.</p></div>'+
            '</div><div class="visual-context-quote">«'+quote+'»</div>';
    }
    const insight = visualMotifInsights[q.motif] || visualMotifInsights.mandala;
    const subject = escapeHtml(q.subjectWord);
    const domain = escapeHtml(q.domain);
    const archetype = escapeHtml(q.archetype);
    const description = escapeHtml(q.archetypeDesc);
    const quote = escapeHtml(q.text.length > 190 ? `${q.text.slice(0, 187).trim()}…` : q.text);
    return `<span class="visual-caption-tag">КЛЮЧ К КОМПОЗИЦИИ • ${domain} • ${archetype}</span>
        <p>${description}</p>
        <div class="visual-context-grid">
            <div class="visual-context-item"><span>Композиционный принцип</span><p><strong>${insight.label}.</strong> ${insight.form}</p></div>
            <div class="visual-context-item"><span>Символический слой</span><p>${insight.meaning}</p></div>
            <div class="visual-context-item"><span>Тематическая связь</span><p>Образ интерпретирует понятие «${subject}» в смысловом поле «${domain}». Геометрия переводит абстрактную тему в систему визуальных отношений, акцентов и направлений.</p></div>
            <div class="visual-context-item"><span>Как читать изображение</span><p>Начните с центральной формы, затем проследите за повторениями, разрывами и линиями, которые связывают отдельные части. Так раскрывается движение от исходной идеи к её внутренним противоречиям.</p></div>
        </div>
        <div class="visual-context-quote">«${quote}»</div>`;
};

const bindVisualInteractions = () => {
    const box = document.getElementById('main-visual-box');
    if (!box) return;
    box.addEventListener('pointermove', e => {
        const rect = box.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - py) * 7;
        const ry = (px - 0.5) * 7;
        box.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        box.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
        box.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    });
    box.addEventListener('pointerleave', () => {
        box.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
    });
};

const draw = () => {
    let id = location.hash.replace('#', '').trim();
    if (!/^[a-zA-Z0-9_-]{6,24}$/.test(id)) {
        id = genId();
        location.replace('#' + id);
        return;
    }
    if (hist[pos] !== id) {
        if (!hist.includes(id)) {
            hist.push(id);
            pos = hist.length - 1;
        } else {
            pos = hist.indexOf(id);
        }
    }

    const q = buildData(id);
    const english=window.AEON_LANG==='en';
    const ukrainian=window.AEON_LANG==='uk'||document.documentElement.lang==='uk';
    const localized=(ru,en,uk)=>english?en:ukrainian?uk:ru;
    currentBlock = q;
    const has = !isVaultLocked && db.some(x => x.id === id);
    previewNextId = genId();
    const nq = buildData(previewNextId);

    playSynthPulse(q.hue);

    document.documentElement.style.setProperty('--ac', q.ac);
    document.documentElement.style.setProperty('--ac-hover', q.acHover);
    document.documentElement.style.setProperty('--tx', q.tx);
    document.documentElement.style.setProperty('--tx-inv', q.txInv);
    document.documentElement.style.setProperty('--mix', q.mix);
    document.documentElement.style.setProperty('--img-mix', q.imgMix);
    document.body.style.background = q.bg;
    document.body.style.color = q.tx;

    document.getElementById('core-render').innerHTML = `
        <div class="visual-column">
            <div class="visual-box" id="main-visual-box">
                <canvas id="main-art-canvas" width="1000" height="1250"></canvas>
                <div class="visual-glare"></div>
                <div class="visual-scanline"></div>
                <div class="visual-orbit-ring"></div>
                <div class="visual-guard-layer"></div>
                <div class="visual-hud">
                    <span>${localized('АРХЕТИП','ARCHETYPE','АРХЕТИП')}: ${q.archetype}</span>
                    <span>SIG: ${q.sig.slice(0, 10)}</span>
                </div>
            </div>
            <div class="visual-caption stagger-item" style="--stagger:1;">
                ${buildVisualCaption(q)}
            </div>
        </div>
        <div class="text-box">
            <div class="meta-info stagger-item" style="--stagger:0;">
                <span>URI: #${id} (${id.length} ${localized('СИМВ.','CHARS','СИМВ.')})</span>
                <span class="domain-pill">${q.domain}</span>
                <a href="#${id}" class="ext-link" onclick="event.preventDefault(); copyLink()" title="${localized('Скопировать прямую ссылку','Copy direct link','Скопіювати пряме посилання')}">[${localized('КОПИРОВАТЬ ССЫЛКУ','COPY LINK','КОПІЮВАТИ ПОСИЛАННЯ')}]</a>
                <span>${localized('ЭНТРОПИЯ','ENTROPY','ЕНТРОПІЯ')}: ${q.entropy}</span>
            </div>
            <h1 class="quote-content stagger-item" style="--stagger:1;">«${q.text}»</h1>
            <p class="quote-author stagger-item" style="--stagger:2;">${q.author} • ${localized('Школа','School','Школа')}: ${q.domain}</p>
            <div class="controls-grid stagger-item" style="--stagger:4;">
                <button class="btn btn-icon" onclick="goBack()" ${pos <= 0 ? 'disabled' : ''} title="${localized('Предыдущий блок (←)','Previous block (←)','Попередній блок (←)')}">⮜</button>
                <button class="btn btn-primary" onclick="generateNew()" title="${localized('Синтезировать новый смысл (→ / Пробел)','Generate a new idea (→ / Space)','Створити новий сенс (→ / Пробіл)')}">${localized('СИНТЕЗ СМЫСЛА ⮞','GENERATE NEW IDEA ⮞','СТВОРИТИ НОВИЙ СЕНС ⮞')}</button>
                <button class="btn btn-save" style="background: ${has ? q.ac : 'rgba(0,0,0,0.3)'}; color: ${has ? q.txInv : q.tx}; border-color: ${has ? q.ac : 'rgba(128,128,128,0.3)'};" onclick="toggleSave('${id}')" title="${localized('Сохранить в шифрованный сейф (S)','Save to encrypted vault (S)','Зберегти в зашифрований сейф (S)')}">${has ? '★ '+localized('В СЕЙФЕ','IN VAULT','У СЕЙФІ') : '☆ '+localized('СОХРАНИТЬ','SAVE','ЗБЕРЕГТИ')}</button>
                <button class="btn btn-icon" onclick="copyLink()" title="${localized('Скопировать уникальную ссылку (L)','Copy unique link (L)','Скопіювати унікальне посилання (L)')}">🔗</button>
                <button class="btn btn-icon" onclick="copyCurrentBlock()" title="${localized('Скопировать весь трактат с подписью','Copy the complete text with attribution','Скопіювати весь трактат з атрибуцією')}">📝</button>
                <button class="btn btn-icon" onclick="downloadPoster()" title="${localized('Скачать подписанный постер PNG','Download signed PNG poster','Завантажити підписаний постер PNG')}">⭳</button>
                <button class="btn btn-icon" onclick="shareAPI()" title="${localized('Поделиться ссылкой','Share link','Поділитися посиланням')}">⏍</button>
                <button class="btn btn-icon aeon-thesis-trigger" type="button" onclick="toggleThesisSummary()" title="${localized('Показать краткую сводку тезисов','Show a brief thesis summary','Показати короткий підсумок тез')}" aria-controls="aeon-thesis-summary" aria-expanded="false">≡</button>
                <button class="btn btn-icon aeon-reader-tools-toggle" type="button" onclick="toggleReaderTools()" title="${localized('Инструменты чтения, озвучивание и заметки','Reading tools, speech, and notes','Інструменти читання, озвучення та нотатки')}" aria-controls="aeon-reader-tools" aria-expanded="false">Aa</button>
            </div>
            <div class="aeon-thesis-summary" id="aeon-thesis-summary" hidden aria-live="polite"></div>
            <section class="aeon-reader-tools" id="aeon-reader-tools" hidden aria-label="${localized('Инструменты чтения и заметки','Reading tools and notes','Інструменти читання й нотатки')}">
                <div class="aeon-reader-tools-head">
                    <div><span class="exp-label">${localized('ПЕРСОНАЛЬНЫЕ ИНСТРУМЕНТЫ','PERSONAL TOOLS','ОСОБИСТІ ІНСТРУМЕНТИ')}</span><strong>${localized('Чтение и работа с материалом','Reading and working with content','Читання та робота з матеріалом')}</strong></div>
                    <button type="button" class="aeon-thesis-close" onclick="toggleReaderTools(false)" aria-label="${localized('Закрыть инструменты','Close tools','Закрити інструменти')}">×</button>
                </div>
                <div class="aeon-reader-tool-buttons">
                    <button type="button" class="btn" onclick="adjustCoreText(-1)" title="${localized('Уменьшить размер текста','Decrease text size','Зменшити розмір тексту')}">A− <span>${localized('МЕНЬШЕ','SMALLER','МЕНШЕ')}</span></button>
                    <button type="button" class="btn" onclick="adjustCoreText(1)" title="${localized('Увеличить размер текста','Increase text size','Збільшити розмір тексту')}">A+ <span>${localized('БОЛЬШЕ','LARGER','БІЛЬШЕ')}</span></button>
                    <button type="button" class="btn" onclick="resetCoreText()" title="${localized('Вернуть исходный размер текста','Reset text size','Повернути початковий розмір тексту')}">A↺ <span>${localized('СБРОС','RESET','СКИНУТИ')}</span></button>
                    <button type="button" class="btn" id="aeon-speech-toggle" onclick="toggleCoreSpeech()" title="${localized('Озвучить основной материал','Read the main content aloud','Озвучити основний матеріал')}">◖)) <span>${localized('СЛУШАТЬ','LISTEN','СЛУХАТИ')}</span></button>
                    <button type="button" class="btn" id="aeon-focus-toggle" onclick="toggleCoreFocus()" aria-pressed="false" title="${localized('Скрыть визуальную колонку для сосредоточенного чтения','Hide the visual column for focused reading','Приховати візуальну колонку для зосередженого читання')}">◎ <span>${localized('ФОКУС','FOCUS','ФОКУС')}</span></button>
                </div>
                <label class="aeon-note-label" for="aeon-core-note">${localized('ЗАМЕТКА К ТЕКУЩЕМУ БЛОКУ','NOTE FOR THIS BLOCK','НОТАТКА ДО ПОТОЧНОГО БЛОКА')} <span>${localized('СОХРАНЯЕТСЯ ЛОКАЛЬНО, БЕЗ ШИФРОВАНИЯ','SAVED LOCALLY, NOT ENCRYPTED','ЗБЕРІГАЄТЬСЯ ЛОКАЛЬНО, БЕЗ ШИФРУВАННЯ')}</span></label>
                <textarea id="aeon-core-note" class="aeon-core-note" maxlength="2000" rows="3" placeholder="${localized('Запишите собственную мысль, вопрос или вывод к этому материалу…','Write your own thought, question, or conclusion about this material…','Запишіть власну думку, запитання або висновок щодо цього матеріалу…')}"></textarea>
                <div class="aeon-note-footer"><span id="aeon-note-status" aria-live="polite">${localized('Заметка привязана к ID текущего блока.','Note is linked to the current block ID.','Нотатку пов’язано з ID поточного блока.')}</span><div><button type="button" class="btn" onclick="copyCoreNote()">${localized('КОПИРОВАТЬ','COPY','КОПІЮВАТИ')}</button><button type="button" class="btn btn-danger" onclick="clearCoreNote()">${localized('ОЧИСТИТЬ','CLEAR','ОЧИСТИТИ')}</button></div></div>
            </section>
            <div class="quote-explanation stagger-item" style="--stagger:3;">
                <div>
                    <span class="exp-label">${aeonCoreText('СИСТЕМНЫЙ АНАЛИЗ КОНТЕКСТА:','SYSTEMS CONTEXT ANALYSIS:','СИСТЕМНИЙ АНАЛІЗ КОНТЕКСТУ:')}</span>
                    <p>${q.explanation}</p>
                </div>
                <div class="dialectic-block">
                    <span class="exp-label">${aeonCoreText('ДИАЛЕКТИЧЕСКАЯ ТРИАДА:','DIALECTICAL TRIAD:','ДІАЛЕКТИЧНА ТРІАДА:')}</span>
                    <p>${q.dialectic}</p>
                </div>
                <div class="phenomenology-block">
                    <span class="exp-label">${aeonCoreText('ФЕНОМЕНОЛОГИЧЕСКИЙ СРЕЗ:','PHENOMENOLOGICAL VIEW:','ФЕНОМЕНОЛОГІЧНИЙ ЗРІЗ:')}</span>
                    <p>${q.phenomenology}</p>
                </div>
                <div class="corollary-block">
                    <p>${q.corollary}</p>
                </div>
                <div class="axiom-block">${q.axiom}</div>
                <div class="manifest-block">${q.manifest}</div>
            </div>
            <section class="philosophy-context stagger-item" id="philosophy-context">${renderPhilosophyContext(q)}</section>
            <div class="preview-card stagger-item" style="--stagger:5;" onclick="goTo('${previewNextId}')">
                <div class="preview-label">${aeonCoreText('Следующая итерация','Next iteration','Наступна ітерація')} • #${previewNextId} (${previewNextId.length} ${aeonCoreText('симв.','chars','симв.')}) • ${nq.domain}:</div>
                <div class="preview-text">«${nq.text}» — ${nq.author}</div>
            </div>
        </div>
    `;

    const mainCanvas = document.getElementById('main-art-canvas');
    renderProceduralArt(mainCanvas, q);
    bindVisualInteractions();
    window.dispatchEvent(new CustomEvent('aeon:core-rendered',{detail:{id:q.id}}));
};

const legalData = {
    vault: {
        t: "Многоуровневый Крипто-Сейф (AES-256-GCM + PBKDF2-SHA512)",
        c: ""
    },
    privacy: {
        t: "Политика Конфиденциальности (Zero-Tracking Architecture)",
        c: `<p><strong>1. Локальная архитектура без трекинга:</strong> Платформа AEON CORE спроектирована по принципу <em>Privacy-by-Design</em>. Мы не используем серверные базы данных, стороннюю аналитику, рекламные пиксели, телеметрию, fingerprinting или файлы cookie.</p>
            <p><strong>2. Автоматическое шифрование хранилища:</strong> Все записи в <code>localStorage</code> автоматически шифруются алгоритмом <code>AES-256-GCM</code> с производным ключом <code>PBKDF2-SHA512</code> (210 000 итераций) и проверкой целостности. Данные никогда не покидают ваше устройство.</p>
            <p><strong>3. Политика безопасности контента (CSP &amp; No-Referrer):</strong> Приложение защищено заголовками <code>Content-Security-Policy</code>, запретом встраивания во фреймы (<code>frame-ancestors 'none'</code>) и политикой <code>no-referrer</code>.</p>`
    },
    antitheft: {
        t: "Протокол Защиты от Воровства (Anti-Theft & Integrity)",
        c: `<p><strong>1. Многоуровневая защита активов:</strong> Платформа применяет комплекс клиентских механизмов защиты от несанкционированного парсинга, хотлинкинга, подмены хранилища и плагиата.</p>
            <p><strong>2. Криптографическая маркировка Canvas:</strong> Все изображения генерируются локально на защищённом холсте HTML5 Canvas и снабжаются цифровой подписью (<code>AEON CORE • #ID • SIG</code>). Контекстное меню и прямое перетаскивание холста заблокированы.</p>
            <p><strong>3. Автоматическая атрибуция буфера обмена:</strong> При ручном копировании философских фрагментов ядро автоматически внедряет идентификатор источника, школу и контрольный хеш.</p>
            <p><strong>4. Защита от фреймов и контроль DOM:</strong> Anti-Clickjacking блокирует запуск интерфейса внутри сторонних <code>&lt;iframe&gt;</code>, а наблюдатель целостности отслеживает вмешательство в защитные узлы.</p>`
    },
    terms: {
        t: "Условия Использования (Terms of Service)",
        c: `<p><strong>1. Общие положения:</strong> Настоящее соглашение регулирует использование веб-платформы AEON CORE. Доступ к платформе означает принятие настоящих условий в редакции, действующей в 2026–2027 годах.</p>
            <p><strong>2. Назначение сервиса:</strong> Платформа предоставляется в художественных, философских и исследовательских целях. Запрещается использование автоматизированных скраперов или попытки вмешательства в работу защитных скриптов.</p>`
    },
    ai: {
        t: "Декларация Искусственного Интеллекта",
        c: `<p><strong>1. Алгоритмический синтез:</strong> Все философские высказывания, системные анализы, диалектические триады, феноменологические срезы, аксиомы и абстрактные полотна синтезируются локальным детерминированным движком без обращения к внешним облачным API.</p>
            <p><strong>2. Динамическая энтропия ссылок:</strong> Каждый идентификатор формируется криптографическим генератором случайных чисел с переменной длиной от 6 до 20 символов и однозначно определяет всю архитектуру смыслового блока.</p>`
    },
    copyright: {
        t: "Авторские Права (Copyright & Integrity)",
        c: `<p><strong>1. Интеллектуальная собственность:</strong> Архитектура ядра AEON CORE, алгоритмы процедурной генерации графики и текста, дизайн-система и защитные протоколы охраняются законодательством об авторском праве. © 2026–2027 AEON CORE SUBSYSTEM.</p>
            <p><strong>2. Лицензия на сгенерированные артефакты:</strong> Сгенерированные постеры, трактаты и текстовые блоки разрешается свободно использовать при сохранении встроенной цифровой подписи <code>AEON CORE • SIG</code>.</p>`
    },
    disclaimer: {
        t: "Отказ от ответственности (Disclaimer)",
        c: `<p><strong>1. Художественный характер:</strong> Все сгенерированные тексты представляют собой абстрактные философские конструкции и не являются научными, медицинскими, финансовыми или юридическими рекомендациями.</p>
            <p><strong>2. Ответственность за мастер-пароль:</strong> Поскольку шифрование AES-256-GCM выполняется локально без отправки ключей на сервер, утеря мастер-пароля делает расшифровку сейфа невозможной — восстановление возможно только через сброс или импорт резервной копии.</p>`
    },
    ads: {
        t: "Реклама и SEO Оптимизация",
        c: `<p><strong>1. Принцип No-Ads:</strong> AEON CORE полностью свободен от рекламных сетей, баннеров, всплывающих окон, партнёрских скриптов и скрытых трекеров.</p>
            <p><strong>2. Кроссплатформенная архитектура:</strong> Адаптивная вёрстка с поддержкой Safe-Area, PWA-манифеста и мета-тегов Open Graph обеспечивает корректную работу на ПК, планшетах и смартфонах.</p>`
    },
    stats: {
        t: "Service Status & Diagnostics",
        c: ""
    }
};

const renderVaultModalContent = () => {
    if (isVaultLocked) {
        return `<p><strong>${aeonCoreText('Статус хранилища','Vault status','Стан сховища')}:</strong> ${aeonCoreText('Заблокировано шифрованием','Locked with','Заблоковано шифруванням')} <code>AES-256-GCM</code> ${aeonCoreText('с производным ключом','using a derived key','із похідним ключем')} <code>PBKDF2-SHA512</code>. ${aeonCoreText('Введите мастер-пароль для доступа к сохранённым блокам.','Enter the master password to access saved blocks.','Введіть майстер-пароль, щоб отримати доступ до збережених блоків.')}</p>
            <div style="display:flex; flex-direction:column; gap:12px; margin-top:16px;">
                <input type="password" id="vault-modal-unlock" class="vault-input" autocomplete="current-password" aria-label="${aeonCoreText('Мастер-пароль','Master password','Майстер-пароль')}" placeholder="${aeonCoreText('Введите мастер-пароль...','Enter the master password...','Введіть майстер-пароль...')}" onkeydown="if(event.key==='Enter') unlockVaultWithPassphrase()">
                <div style="display:flex; gap:10px; flex-wrap:wrap;">
                    <button class="btn btn-primary" style="flex:1;" onclick="unlockVaultWithPassphrase()">${aeonCoreText('Расшифровать сейф','Decrypt vault','Розшифрувати сейф')}</button>
                    <button class="btn btn-danger" onclick="clearArchive()">${aeonCoreText('Сбросить сейф','Reset vault','Скинути сейф')}</button>
                </div>
            </div>`;
    }
    return `<p><strong>${aeonCoreText('Многоуровневая криптография','Layered cryptography','Багаторівнева криптографія')}:</strong> ${aeonCoreText('Все сохранённые блоки автоматически шифруются алгоритмом','All saved blocks are encrypted with','Усі збережені блоки автоматично шифруються алгоритмом')} <code>AES-256-GCM</code> (${aeonCoreText('210 000 итераций','210,000 iterations of','210 000 ітерацій')} <code>PBKDF2-SHA512</code>, 192-${aeonCoreText('битная соль','bit salt','бітна сіль')}, 96-${aeonCoreText('битный вектор IV','bit IV','бітний вектор IV')}) ${aeonCoreText('и проверяются механизмом аутентичности AES-GCM.','and verified by the AES-GCM authentication mechanism.','та перевіряються механізмом автентифікації AES-GCM.')}</p>
        <p><strong>${aeonCoreText('Персональный мастер-пароль','Personal master password','Персональний майстер-пароль')}:</strong> ${aeonCoreText('Установите собственный пароль для полной блокировки архива при закрытии сессии или используйте экспорт в зашифрованный контейнер','Set your own password to lock the archive when the session ends, or export it to an encrypted','Установіть власний пароль для повного блокування архіву після завершення сеансу або експортуйте його до зашифрованого контейнера')} <code>.AEON</code>.</p>
        <div style="display:flex; flex-direction:column; gap:12px; margin-top:16px;">
            <input type="password" id="vault-new-pass" class="vault-input" autocomplete="new-password" aria-label="${aeonCoreText('Новый мастер-пароль','New master password','Новий майстер-пароль')}" placeholder="${aeonCoreText('Новый мастер-пароль (минимум 12 символов)...','New master password (at least 12 characters)...','Новий майстер-пароль (щонайменше 12 символів)...')}" onkeydown="if(event.key==='Enter') setVaultPassphrase()">
            <div style="display:flex; gap:10px; flex-wrap:wrap;">
                <button class="btn btn-primary" style="flex:1;" onclick="setVaultPassphrase()">${vaultPassphrase?aeonCoreText('Обновить пароль AES-256','Update AES-256 password','Оновити пароль AES-256'):aeonCoreText('Установить пароль AES-256','Set AES-256 password','Установити пароль AES-256')}</button>
                ${vaultPassphrase?`<button class="btn" onclick="lockVault()">${aeonCoreText('Заблокировать сейф','Lock vault','Заблокувати сейф')}</button><button class="btn btn-danger" onclick="clearVaultPassphrase()">${aeonCoreText('Снять пароль','Remove password','Зняти пароль')}</button>`:''}
            </div>
        </div>`;
};


const renderStatsModalContent = () => `<p>${aeonCoreText('Диагностика локальных подсистем ядра в реальном времени:','Live diagnostics of local Core subsystems:','Діагностика локальних підсистем ядра в реальному часі:')}</p><div class="status-grid"><div class="status-item">${aeonCoreText('Процедурный философский движок','Procedural philosophy engine','Процедурний філософський рушій')}<br><span class="status-ok">● ONLINE • MULTI-LAYER</span></div><div class="status-item">${aeonCoreText('Генератор идентификаторов','Identifier generator','Генератор ідентифікаторів')}<br><span class="status-ok">● ACTIVE • 6–20 CHARS CSPRNG</span></div><div class="status-item">AES-256-GCM + SHA-512 Vault<br><span class="status-ok">● ${isVaultLocked?aeonCoreText('ЗАБЛОКИРОВАН','LOCKED','ЗАБЛОКОВАНО'):aeonCoreText('АКТИВЕН','ACTIVE','АКТИВНО')}</span></div><div class="status-item">${aeonCoreText('Локальная память','Local memory storage','Локальна пам’ять')}<br><span class="status-ok">● READY (${isVaultLocked?'ENCRYPTED':db.length+' '+aeonCoreText('БЛОКОВ','BLOCKS','БЛОКІВ')})</span></div></div><p>${aeonCoreText('Внешний мониторинг доступности узла:','External service availability monitor:','Зовнішній моніторинг доступності вузла:')} <a href="https://stats.uptimerobot.com/xDl8ZDkokp" target="_blank" rel="noopener noreferrer" style="color:var(--ac);">UptimeRobot Monitor ↗</a></p>`;

let modalCloseTimer = null;
window.AEON_ACTIVE_MODAL_TYPE = null;
window.openModal = (type) => {
    if (!Object.prototype.hasOwnProperty.call(legalData, type)) return;
    window.AEON_ACTIVE_MODAL_TYPE = type;
    if (modalCloseTimer) {
        clearTimeout(modalCloseTimer);
        modalCloseTimer = null;
    }
    if (type === 'vault') {
        legalData.vault.c = renderVaultModalContent();
    } else if (type === 'stats') {
        legalData.stats.c = renderStatsModalContent();
    }
    document.getElementById('modal-title').textContent = legalData[type].t;
    document.getElementById('modal-text').innerHTML = legalData[type].c;
    const m = document.getElementById('modal-overlay');
    m.style.display = 'flex';
    setTimeout(() => { m.classList.add('open'); m.style.opacity = '1'; }, 10);
};

window.AEON_REFRESH_ACTIVE_MODAL = () => {
    const type = window.AEON_ACTIVE_MODAL_TYPE;
    if (!type || !Object.prototype.hasOwnProperty.call(legalData,type)) return;
    if (type === 'vault') legalData.vault.c = renderVaultModalContent();
    if (type === 'stats') legalData.stats.c = renderStatsModalContent();
    const title = document.getElementById('modal-title');
    const body = document.getElementById('modal-text');
    if (!title || !body) return;
    title.textContent = legalData[type].t;
    body.innerHTML = legalData[type].c;
};

window.closeModal = (e) => {
    if (e) e.stopPropagation();
    const m = document.getElementById('modal-overlay');
    if (!m || m.style.display === 'none') return;
    m.classList.remove('open');
    m.style.opacity = '0';
    if (modalCloseTimer) clearTimeout(modalCloseTimer);
    modalCloseTimer = setTimeout(() => {
        m.style.display = 'none';
        modalCloseTimer = null;
    }, 350);
};

const initIntegrityGuard = () => {
    const observer = new MutationObserver(() => {
        const badge = document.getElementById('shield-status-badge');
        if (!badge) {
            showToast('⚠ КОНТРОЛЬ ЦЕЛОСТНОСТИ: Зафиксировано вмешательство в DOM');
        }
    });
    observer.observe(document.body, { childList: true, subtree: true });
};

window.addEventListener('hashchange', draw);
window.addEventListener('aeon:languagechange', () => { if (location.hash) draw(); });
window.addEventListener('DOMContentLoaded', async () => {
    initIntegrityGuard();
    await loadInitialVault();
    drawLib();
    draw();
});
