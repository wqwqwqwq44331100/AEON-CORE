(() => {
    const dialog = document.getElementById('aeon-toolbox-dialog');
    const tabs = dialog?.querySelector('.aeon-toolbox-tabs');
    const panels = dialog?.querySelector('.aeon-toolbox-content');
    if (!dialog || !tabs || !panels || document.getElementById('aeon-local-backup-tab')) return;

    const databaseName = 'aeon-core-local-backups';
    const storeName = 'snapshots';
    const maxSnapshots = 8;
    const maxImportBytes = 10 * 1024 * 1024;
    const maxExternalFileBytes = 15 * 1024 * 1024;
    const backupKdfIterations = 220000;
    const backupAad = 'AEON_CORE_PORTABLE_BACKUP_V1|AES-256-GCM|PBKDF2-HMAC-SHA512|220000';
    const language=()=>window.AEON_LANG==='en'?'en':window.AEON_LANG==='uk'?'uk':'ru';
    const english=()=>language()==='en';
    const ukrainianCopy=new Map([["РЕЗЕРВНЫЕ КОПИИ","РЕЗЕРВНІ КОПІЇ"],["Локальная точка уже содержит эти данные. Время сохранения обновлено.","Локальна точка вже містить ці дані. Час збереження оновлено."],["Точка восстановления создана на этом устройстве.","Точку відновлення створено на цьому пристрої."],["Локальная точка восстановления обновлена.","Локальну точку відновлення оновлено."],["ЛОКАЛЬНО","ЛОКАЛЬНО"],["Размер точки: ","Розмір точки: "],["Выберите точку восстановления","Оберіть точку відновлення"],["Резервная копия скачана. Заметки и черновики внутри JSON не зашифрованы.","Резервну копію завантажено. Нотатки й чернетки у файлі JSON не зашифровані."],["Неподдерживаемый формат резервной копии.","Непідтримуваний формат резервної копії."],["Контрольная сумма не совпадает. Файл мог быть повреждён.","Контрольна сума не збігається. Файл міг бути пошкоджений."],["Файл содержит недопустимый ключ.","Файл містить недопустимий ключ."],["Файл содержит незащищённый или некорректный архив.","Файл містить незахищений або некоректний архів."],["Размер резервной копии превышает допустимый предел.","Розмір резервної копії перевищує допустиму межу."],["Файл больше 10 МБ.","Файл більший за 10 МБ."],["Данные восстановлены. Обновите страницу, чтобы применить все настройки.","Дані відновлено. Оновіть сторінку, щоб застосувати всі налаштування."],["Не удалось восстановить резервную копию.","Не вдалося відновити резервну копію."],["Текущие локальные настройки будут заменены содержимым выбранной точки. Перед восстановлением будет создана резервная точка. Продолжить?","Поточні локальні налаштування буде замінено вмістом вибраної точки. Перед відновленням буде створено резервну точку. Продовжити?"],["Точка восстановлена. Перезагрузите страницу.","Точку відновлено. Перезавантажте сторінку."],["Не удалось восстановить точку: ","Не вдалося відновити точку: "],["Удалить выбранную локальную точку восстановления?","Видалити вибрану локальну точку відновлення?"],["Точка восстановления удалена.","Точку відновлення видалено."],["Не удалось удалить точку: ","Не вдалося видалити точку: "],["AEON CORE / ЛОКАЛЬНЫЕ ДАННЫЕ","AEON CORE / ЛОКАЛЬНІ ДАНІ"],["Резервирование и восстановление","Резервне копіювання та відновлення"],["Создавайте локальные точки восстановления, переносите настройки и восстанавливайте данные без учётной записи и внешнего сервера.","Створюйте локальні точки відновлення, переносіть налаштування та відновлюйте дані без облікового запису й зовнішнього сервера."],["ДАННЫЕ AEON","ДАНІ AEON"],["ТОЧКИ ВОССТАНОВЛЕНИЯ","ТОЧКИ ВІДНОВЛЕННЯ"],["ХРАНИЛИЩЕ БРАУЗЕРА","СХОВИЩЕ БРАУЗЕРА"],["ЛОКАЛЬНЫЕ ТОЧКИ","ЛОКАЛЬНІ ТОЧКИ"],["СОЗДАТЬ ТОЧКУ","СТВОРИТИ ТОЧКУ"],["ВОССТАНОВИТЬ","ВІДНОВИТИ"],["УДАЛИТЬ ТОЧКУ","ВИДАЛИТИ ТОЧКУ"],["Файл резервной копии","Файл резервної копії"],["Экспорт переносит только безопасные для перемещения настройки, черновики и заметки. Зашифрованный архив включается только при использовании собственного мастер-пароля; локальный ключ устройства не экспортируется.","Експорт переносить лише налаштування, чернетки й нотатки, які можна безпечно переміщувати. Зашифрований архів додається лише за використання власного майстер-пароля; локальний ключ пристрою не експортується."],["СКАЧАТЬ КОПИЮ","ЗАВАНТАЖИТИ КОПІЮ"],["ВОССТАНОВИТЬ ИЗ ФАЙЛА","ВІДНОВИТИ З ФАЙЛУ"],["Хранение на устройстве","Зберігання на пристрої"],["Браузер может разрешить сайту попросить постоянное хранилище, чтобы снизить вероятность автоматического удаления данных. Это не заменяет экспорт резервных копий.","Браузер може дозволити сайту запросити постійне сховище, щоб зменшити ймовірність автоматичного видалення даних. Це не замінює експорт резервних копій."],["ЗАПРОСИТЬ ПОСТОЯННОЕ ХРАНЕНИЕ","ЗАПРОСИТИ ПОСТІЙНЕ ЗБЕРІГАННЯ"],["Важно: внутренние точки находятся в IndexedDB этого же профиля браузера и не являются независимой копией устройства. Экспортируемые заметки и черновики сохраняются в обычном JSON без шифрования. Хранилище браузера может быть очищено пользователем или системой.","Важливо: внутрішні точки зберігаються в IndexedDB цього самого профілю браузера й не є незалежною копією пристрою. Експортовані нотатки та чернетки зберігаються у звичайному JSON без шифрування. Сховище браузера може бути очищене користувачем або системою."],["Хранилище недоступно: ","Сховище недоступне: "],["Не удалось создать точку: ","Не вдалося створити точку: "],["Экспорт не выполнен: ","Експорт не виконано: "],["Этот браузер не поддерживает запрос постоянного хранения.","Цей браузер не підтримує запит постійного зберігання."],["Браузер разрешил постоянное хранение.","Браузер дозволив постійне зберігання."],["Браузер не предоставил постоянное хранение. Создавайте внешние копии.","Браузер не надав постійного зберігання. Створюйте зовнішні копії."],["Не удалось запросить постоянное хранение.","Не вдалося запросити постійне зберігання."],["Локальные копии недоступны: ","Локальні копії недоступні: ",["ПАРОЛЬ ШИФРУВАННЯ РЕЗЕРВНОЇ КОПІЇ","ПАРОЛЬ ШИФРУВАННЯ РЕЗЕРВНОЇ КОПІЇ"],["Пароль має містити щонайменше 14 символів і три групи знаків.","Пароль має містити щонайменше 14 символів і три групи знаків."],["Неправильний пароль або пошкоджений файл резервної копії.","Неправильний пароль або пошкоджений файл резервної копії."],["Стару резервну копію не зашифровано. Імпортувати її попри це?","Стару резервну копію не зашифровано. Імпортувати її попри це?"],["Файл резервної копії зашифровано AES-256-GCM. Зберігайте пароль окремо: його неможливо відновити з файлу.","Файл резервної копії зашифровано AES-256-GCM. Зберігайте пароль окремо: його неможливо відновити з файлу."],["Введіть пароль шифрування резервної копії.","Введіть пароль шифрування резервної копії."],["Пароль должен содержать не менее 14 символов и минимум три группы знаков.","Пароль має містити щонайменше 14 символів і три групи знаків."],["Неправильный пароль или повреждённый файл резервной копии.","Неправильний пароль або пошкоджений файл резервної копії."],["Старая резервная копия не зашифрована. Импортировать её несмотря на это?","Стару резервну копію не зашифровано. Імпортувати її попри це?"],["Файл резервной копии зашифрован AES-256-GCM. Храните пароль отдельно: его невозможно восстановить из файла.","Файл резервної копії зашифровано AES-256-GCM. Зберігайте пароль окремо: його неможливо відновити з файлу."],["Введите пароль шифрования резервной копии.","Введіть пароль шифрування резервної копії."],["ПАРОЛЬ ШИФРОВАНИЯ РЕЗЕРВНОЙ КОПИИ","ПАРОЛЬ ШИФРУВАННЯ РЕЗЕРВНОЇ КОПІЇ"],["Не менее 14 символов и минимум три группы знаков. Пароль не сохраняется на устройстве.","Щонайменше 14 символів і три групи знаків. Пароль не зберігається на пристрої."]]]);
    const label=(ru,en)=>language()==='en'?en:language()==='uk'?(ukrainianCopy.get(ru)||ru):ru;
    const appKey = key => key.startsWith('aeonCore') || key.startsWith('aeon_core_') || key.startsWith('aeon_reader_');
    const exportableKey = key => appKey(key) && !/device.?entropy|master.?key|passphrase|password|secret|token/i.test(key);
    let selectedSnapshot = '';
    let snapshots = [];
    let databasePromise = null;
    let captureTimer = null;
    let storageHooked = false;

    const button = document.createElement('button');
    button.type = 'button';
    button.id = 'aeon-local-backup-tab';
    button.className = 'aeon-toolbox-tab';
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-selected', 'false');
    button.dataset.toolTab = 'local-backup';
    button.textContent = label('РЕЗЕРВНЫЕ КОПИИ', 'BACKUPS');
    tabs.append(button);

    const panel = document.createElement('section');
    panel.className = 'aeon-toolbox-panel aeon-backup-panel';
    panel.dataset.toolPanel = 'local-backup';
    panel.hidden = true;
    panel.innerHTML = '<div class="aeon-backup-intro"><div><span class="aeon-toolbox-kicker" id="aeon-backup-kicker"></span><h3 id="aeon-backup-title"></h3><p id="aeon-backup-description"></p></div><span class="aeon-backup-local-mark" id="aeon-backup-local-only">LOCAL ONLY</span></div><div class="aeon-backup-metrics"><div><span id="aeon-backup-space-label"></span><strong id="aeon-backup-space">—</strong></div><div><span id="aeon-backup-snapshots-label"></span><strong id="aeon-backup-snapshots-count">0 / 8</strong></div><div><span id="aeon-backup-storage-label"></span><strong id="aeon-backup-storage">—</strong></div></div><div class="aeon-backup-section"><label for="aeon-backup-select" id="aeon-backup-select-label"></label><select id="aeon-backup-select" class="aeon-toolbox-search"><option value=""></option></select><div class="aeon-backup-actions"><button type="button" class="primary" id="aeon-backup-create"></button><button type="button" id="aeon-backup-restore"></button><button type="button" class="danger" id="aeon-backup-delete"></button></div><p class="aeon-backup-status" id="aeon-backup-status" role="status" aria-live="polite"></p></div><div class="aeon-backup-divider"></div><div class="aeon-backup-section"><h4 id="aeon-backup-file-title"></h4><p id="aeon-backup-file-description"></p><label for="aeon-backup-password" id="aeon-backup-password-label"></label><input type="password" id="aeon-backup-password" class="aeon-toolbox-search" autocomplete="new-password" spellcheck="false" maxlength="512"><p id="aeon-backup-password-hint"></p><div class="aeon-backup-actions"><button type="button" class="primary" id="aeon-backup-export"></button><button type="button" id="aeon-backup-import"></button><input type="file" id="aeon-backup-file" accept="application/json,.json" hidden></div></div><div class="aeon-backup-divider"></div><div class="aeon-backup-section"><h4 id="aeon-backup-persistence-title"></h4><p id="aeon-backup-persistence-description"></p><div class="aeon-backup-actions"><button type="button" id="aeon-backup-persistence"></button></div></div><p class="aeon-backup-warning" id="aeon-backup-warning"></p>';
    panels.append(panel);

    const get = id => document.getElementById(id);
    const setStatus = (message, error = false) => {
        const target = get('aeon-backup-status');
        target.textContent = message;
        target.classList.toggle('is-error', error);
    };
    const database = () => {
        if (databasePromise) return databasePromise;
        databasePromise = new Promise((resolve, reject) => {
            if (!window.indexedDB) {
                reject(new Error('IndexedDB unavailable'));
                return;
            }
            const request = indexedDB.open(databaseName, 1);
            request.onupgradeneeded = () => {
                const db = request.result;
                if (!db.objectStoreNames.contains(storeName)) db.createObjectStore(storeName, {keyPath: 'id'});
            };
            request.onsuccess = () => {
                const db = request.result;
                db.onversionchange = () => db.close();
                resolve(db);
            };
            request.onerror = () => reject(request.error || new Error('Database open failed'));
            request.onblocked = () => reject(new Error('Database is blocked'));
        });
        return databasePromise;
    };
    const allSnapshots = async () => {
        const db = await database();
        return new Promise((resolve, reject) => {
            const request = db.transaction(storeName, 'readonly').objectStore(storeName).getAll();
            request.onsuccess = () => resolve(request.result.sort((a, b) => b.createdAt - a.createdAt));
            request.onerror = () => reject(request.error);
        });
    };
    const writeSnapshot = async value => {
        const db = await database();
        return new Promise((resolve, reject) => {
            const transaction = db.transaction(storeName, 'readwrite');
            transaction.objectStore(storeName).put(value);
            transaction.oncomplete = () => resolve();
            transaction.onerror = () => reject(transaction.error);
            transaction.onabort = () => reject(transaction.error || new Error('Snapshot write aborted'));
        });
    };
    const deleteSnapshot = async id => {
        const db = await database();
        return new Promise((resolve, reject) => {
            const transaction = db.transaction(storeName, 'readwrite');
            transaction.objectStore(storeName).delete(id);
            transaction.oncomplete = () => resolve();
            transaction.onerror = () => reject(transaction.error);
        });
    };
    const readEntries = () => {
        const entries = {};
        for (let index = 0; index < localStorage.length; index++) {
            const key = localStorage.key(index);
            if (key && appKey(key)) entries[key] = localStorage.getItem(key);
        }
        return entries;
    };
    const fingerprint = value => {
        const input = JSON.stringify(value);
        let hash = 2166136261;
        for (let index = 0; index < input.length; index++) {
            hash ^= input.charCodeAt(index);
            hash = Math.imul(hash, 16777619);
        }
        return (hash >>> 0).toString(16).padStart(8, '0');
    };
    const createSnapshot = async (manual = false, capturedEntries = null) => {
        const entries = capturedEntries || readEntries();
        const signature = fingerprint(entries);
        const existing = snapshots.find(item => item.fingerprint === signature);
        const now = Date.now();
        if (existing) {
            existing.createdAt = now;
            existing.bytes = JSON.stringify(entries).length;
            await writeSnapshot(existing);
            setStatus(label('Локальная точка уже содержит эти данные. Время сохранения обновлено.', 'The local restore point already contains these data. Its timestamp was updated.'));
        } else {
            const record = {
                id: window.crypto?.randomUUID ? crypto.randomUUID() : String(now) + '-' + Math.random().toString(36).slice(2),
                createdAt: now,
                fingerprint: signature,
                bytes: JSON.stringify(entries).length,
                entries
            };
            await writeSnapshot(record);
            setStatus(manual ? label('Точка восстановления создана на этом устройстве.', 'A restore point was created on this device.') : label('Локальная точка восстановления обновлена.', 'The local restore point was updated.'));
        }
        const all = await allSnapshots();
        for (const stale of all.slice(maxSnapshots)) await deleteSnapshot(stale.id);
        await renderSnapshots();
        await updateStorageEstimate();
    };
    const formatBytes = bytes => {
        if (!Number.isFinite(bytes) || bytes < 0) return '—';
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
        return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
    };
    const updateStorageEstimate = async () => {
        const total = get('aeon-backup-space');
        const status = get('aeon-backup-storage');
        const selected = snapshots.find(item => item.id === selectedSnapshot);
        total.textContent = formatBytes(Object.values(readEntries()).reduce((sum, value) => sum + String(value).length * 2, 0));
        status.textContent = label('ЛОКАЛЬНО', 'LOCAL');
        if (navigator.storage?.estimate) {
            try {
                const estimate = await navigator.storage.estimate();
                if (Number.isFinite(estimate.usage) && Number.isFinite(estimate.quota)) {
                    status.textContent = formatBytes(estimate.usage) + ' / ' + formatBytes(estimate.quota);
                }
            } catch (error) {}
        }
        if (selected) get('aeon-backup-select').title = label('Размер точки: ', 'Restore point size: ') + formatBytes(selected.bytes);
    };
    const renderSnapshots = async () => {
        snapshots = await allSnapshots();
        const select = get('aeon-backup-select');
        const previous = selectedSnapshot;
        select.replaceChildren();
        const placeholder = document.createElement('option');
        placeholder.value = '';
        placeholder.textContent = label('Выберите точку восстановления', 'Select a restore point');
        select.append(placeholder);
        snapshots.forEach(item => {
            const option = document.createElement('option');
            option.value = item.id;
            option.textContent = new Date(item.createdAt).toLocaleString(language()==='en'?'en-US':language()==='uk'?'uk-UA':'ru-RU') + ' · ' + formatBytes(item.bytes);
            select.append(option);
        });
        selectedSnapshot = snapshots.some(item => item.id === previous) ? previous : (snapshots[0]?.id || '');
        select.value = selectedSnapshot;
        get('aeon-backup-snapshots-count').textContent = snapshots.length + ' / ' + maxSnapshots;
        get('aeon-backup-restore').disabled = !selectedSnapshot;
        get('aeon-backup-delete').disabled = !selectedSnapshot;
        await updateStorageEstimate();
    };
    const toHex = buffer => Array.from(new Uint8Array(buffer), value => value.toString(16).padStart(2, '0')).join('');
    const digest = async value => {
        if (!crypto?.subtle) throw new Error('Web Crypto unavailable');
        return toHex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value)));
    };
    const encodeBase64 = bytes => btoa(String.fromCharCode(...new Uint8Array(bytes)));
    const decodeBase64 = value => Uint8Array.from(atob(value), character => character.charCodeAt(0));
    const deriveBackupKey = async (password,salt) => {
        if(!crypto?.subtle)throw new Error('Web Crypto unavailable');
        const material=await crypto.subtle.importKey('raw',new TextEncoder().encode(String(password).normalize('NFC')),'PBKDF2',false,['deriveKey']);
        return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:backupKdfIterations,hash:'SHA-512'},material,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
    };
    const encryptBackupEnvelope = async (payload,password) => {
        const salt=crypto.getRandomValues(new Uint8Array(16));
        const iv=crypto.getRandomValues(new Uint8Array(12));
        const key=await deriveBackupKey(password,salt);
        const plaintext=new TextEncoder().encode(JSON.stringify(payload));
        const cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:new TextEncoder().encode(backupAad),tagLength:128},key,plaintext);
        return {app:'AEON_CORE_ENCRYPTED_BACKUP',version:1,algo:'AES-256-GCM',kdf:'PBKDF2-HMAC-SHA512',kdfIterations:backupKdfIterations,salt:encodeBase64(salt),iv:encodeBase64(iv),cipher:encodeBase64(cipher),createdAt:new Date().toISOString()};
    };
    const decryptBackupEnvelope = async (envelope,password) => {
        if(!envelope||typeof envelope!=='object'||Array.isArray(envelope)||envelope.app!=='AEON_CORE_ENCRYPTED_BACKUP'||envelope.version!==1||envelope.algo!=='AES-256-GCM'||envelope.kdf!=='PBKDF2-HMAC-SHA512'||envelope.kdfIterations!==backupKdfIterations||typeof envelope.salt!=='string'||typeof envelope.iv!=='string'||typeof envelope.cipher!=='string')throw new Error(label('Неподдерживаемый формат резервной копии.','Unsupported encrypted backup format.'));
        try{
            const salt=decodeBase64(envelope.salt);
            const iv=decodeBase64(envelope.iv);
            if(salt.length!==16||iv.length!==12)throw new Error('Invalid cryptographic parameters');
            const key=await deriveBackupKey(password,salt);
            const plaintext=await crypto.subtle.decrypt({name:'AES-GCM',iv,additionalData:new TextEncoder().encode(backupAad),tagLength:128},key,decodeBase64(envelope.cipher));
            return JSON.parse(new TextDecoder().decode(plaintext));
        }catch(error){
            throw new Error(label('Неправильный пароль или повреждённый файл резервной копии.','Wrong password or damaged backup file.'));
        }
    };
    const download = (content, name, type) => {
        const blob = new Blob([content], {type});
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = name;
        document.body.append(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1200);
    };
    const exportBackup = async () => {
        const password=get('aeon-backup-password').value;
        const classes=[/[a-z]/.test(password),/[A-Z]/.test(password),/\d/.test(password),/[^A-Za-z0-9]/.test(password)].filter(Boolean).length;
        if(password.length<14||classes<3){
            setStatus(label('Пароль должен содержать не менее 14 символов и минимум три группы знаков.','Use at least 14 characters and at least three character groups.'),true);
            get('aeon-backup-password').focus();
            return;
        }
        const source=readEntries();
        const entries={};
        for(const [key,value] of Object.entries(source)){
            if(!exportableKey(key))continue;
            if(key==='aeonCoreVault_v3'){
                try{
                    const vault=JSON.parse(value);
                    if(vault.enc===true&&vault.salt&&vault.iv&&vault.cipher)entries[key]=value;
                }catch(error){}
                continue;
            }
            entries[key]=value;
        }
        const core={app:'AEON_CORE_LOCAL_BACKUP',version:1,createdAt:new Date().toISOString(),entries};
        const checksum=await digest(JSON.stringify(core));
        const envelope=await encryptBackupEnvelope({...core,checksum},password);
        download(JSON.stringify(envelope,null,2),'AEON_CORE_ENCRYPTED_BACKUP_'+new Date().toISOString().slice(0,10)+'.json','application/json;charset=utf-8');
        get('aeon-backup-password').value='';
        setStatus(label('Файл резервной копии зашифрован AES-256-GCM. Храните пароль отдельно: его невозможно восстановить из файла.','Backup file encrypted with AES-256-GCM. Keep the password separately; it cannot be recovered from the file.'));
    };
    const validateExternalBackup = async data => {
        if (!data || typeof data !== 'object' || Array.isArray(data) || data.app !== 'AEON_CORE_LOCAL_BACKUP' || data.version !== 1 || !data.entries || typeof data.entries !== 'object' || Array.isArray(data.entries)) throw new Error(label('Неподдерживаемый формат резервной копии.', 'Unsupported backup format.'));
        const core = {app: data.app, version: data.version, createdAt: data.createdAt, entries: data.entries};
        if (typeof data.checksum !== 'string' || (await digest(JSON.stringify(core))) !== data.checksum.toLowerCase()) throw new Error(label('Контрольная сумма не совпадает. Файл мог быть повреждён.', 'Checksum mismatch. The file may be damaged.'));
        const clean = {};
        let bytes = 0;
        for (const [key, value] of Object.entries(data.entries)) {
            if (!exportableKey(key) || typeof value !== 'string') throw new Error(label('Файл содержит недопустимый ключ.', 'The file contains an unsupported key.'));
            if (key === 'aeonCoreVault_v3') {
                const vault = JSON.parse(value);
                if (vault.enc !== true || !vault.salt || !vault.iv || !vault.cipher) throw new Error(label('Файл содержит незащищённый или некорректный архив.', 'The backup contains an unprotected or invalid archive.'));
            }
            bytes += key.length + value.length;
            if (value.length > 3 * 1024 * 1024 || bytes > maxImportBytes) throw new Error(label('Размер резервной копии превышает допустимый предел.', 'The backup exceeds the allowed size.'));
            clean[key] = value;
        }
        return clean;
    };
    const importBackup = async file => {
        if(!file)return;
        if(file.size>maxExternalFileBytes){
            setStatus(label('Файл больше 15 МБ.','The file is larger than 15 MB.'),true);
            return;
        }
        const passwordField=get('aeon-backup-password');
        try{
            const data=JSON.parse(await file.text());
            let payload=data;
            if(data?.app==='AEON_CORE_ENCRYPTED_BACKUP'){
                if(!passwordField.value){
                    setStatus(label('Введите пароль шифрования резервной копии.','Enter the backup encryption password.'),true);
                    passwordField.focus();
                    return;
                }
                payload=await decryptBackupEnvelope(data,passwordField.value);
            }else{
                if(!window.confirm(label('Старая резервная копия не зашифрована. Импортировать её несмотря на это?','This legacy backup is not encrypted. Import it anyway?')))return;
            }
            const entries=await validateExternalBackup(payload);
            await createSnapshot(false);
            const previous={};
            for(const key of Object.keys(entries))previous[key]=localStorage.getItem(key);
            try{
                for(const [key,value] of Object.entries(entries))localStorage.setItem(key,value);
            }catch(error){
                for(const [key,value] of Object.entries(previous)){
                    if(value===null)localStorage.removeItem(key);
                    else localStorage.setItem(key,value);
                }
                throw error;
            }
            await createSnapshot(false);
            passwordField.value='';
            setStatus(label('Дані відновлено. Оновіть сторінку, щоб застосувати всі налаштування.','Data restored. Reload the page to apply all settings.'));
        }catch(error){
            setStatus(error.message||label('Не вдалося відновити резервну копію.','Could not restore the backup.'),true);
        }
    };
    const restoreSnapshot = async () => {
        const selected = snapshots.find(item => item.id === selectedSnapshot);
        if (!selected) return;
        if (!window.confirm(label('Текущие локальные настройки будут заменены содержимым выбранной точки. Перед восстановлением будет создана резервная точка. Продолжить?', 'Current local settings will be replaced by the selected restore point. A safety point will be created first. Continue?'))) return;
        try {
            await createSnapshot(false);
            const previous = readEntries();
            try {
                for (const key of Object.keys(previous)) localStorage.removeItem(key);
                for (const [key, value] of Object.entries(selected.entries)) localStorage.setItem(key, value);
            } catch (error) {
                for (const key of Object.keys(readEntries())) localStorage.removeItem(key);
                for (const [key, value] of Object.entries(previous)) localStorage.setItem(key, value);
                throw error;
            }
            setStatus(label('Точка восстановлена. Перезагрузите страницу.', 'Restore point applied. Reload the page.' ));
        } catch (error) {
            setStatus(label('Не удалось восстановить точку: ', 'Could not restore the point: ') + error.message, true);
        }
    };
    const deleteSelectedSnapshot = async () => {
        if (!selectedSnapshot) return;
        if (!window.confirm(label('Удалить выбранную локальную точку восстановления?', 'Delete the selected local restore point?'))) return;
        try {
            await deleteSnapshot(selectedSnapshot);
            selectedSnapshot = '';
            await renderSnapshots();
            setStatus(label('Точка восстановления удалена.', 'Restore point deleted.'));
        } catch (error) {
            setStatus(label('Не удалось удалить точку: ', 'Could not delete the restore point: ') + error.message, true);
        }
    };
    const updateLanguage = () => {
        button.textContent = label('РЕЗЕРВНЫЕ КОПИИ', 'BACKUPS');
        get('aeon-backup-local-only').textContent=label('ТОЛЬКО ЛОКАЛЬНО','LOCAL ONLY','ЛИШЕ ЛОКАЛЬНО');
        get('aeon-backup-kicker').textContent = label('AEON CORE / ЛОКАЛЬНЫЕ ДАННЫЕ', 'AEON CORE / LOCAL DATA');
        get('aeon-backup-title').textContent = label('Резервирование и восстановление', 'Backup and recovery');
        get('aeon-backup-description').textContent = label('Создавайте локальные точки восстановления, переносите настройки и восстанавливайте данные без учётной записи и внешнего сервера.', 'Create local restore points, transfer settings, and recover data without an account or external server.');
        get('aeon-backup-space-label').textContent = label('ДАННЫЕ AEON', 'AEON DATA');
        get('aeon-backup-snapshots-label').textContent = label('ТОЧКИ ВОССТАНОВЛЕНИЯ', 'RESTORE POINTS');
        get('aeon-backup-storage-label').textContent = label('ХРАНИЛИЩЕ БРАУЗЕРА', 'BROWSER STORAGE');
        get('aeon-backup-select-label').textContent = label('ЛОКАЛЬНЫЕ ТОЧКИ', 'LOCAL RESTORE POINTS');
        get('aeon-backup-create').textContent = label('СОЗДАТЬ ТОЧКУ', 'CREATE RESTORE POINT');
        get('aeon-backup-restore').textContent = label('ВОССТАНОВИТЬ', 'RESTORE');
        get('aeon-backup-delete').textContent = label('УДАЛИТЬ ТОЧКУ', 'DELETE POINT');
        get('aeon-backup-password-label').textContent = label('ПАРОЛЬ ШИФРОВАНИЯ РЕЗЕРВНОЙ КОПИИ','BACKUP ENCRYPTION PASSWORD');
        get('aeon-backup-password-hint').textContent = label('Не менее 14 символов и минимум три группы знаков. Пароль не сохраняется на устройстве.','At least 14 characters and three character groups. The password is not stored on this device.');
        get('aeon-backup-file-title').textContent = label('Файл резервной копии', 'Backup file');
        get('aeon-backup-file-description').textContent = label('Экспорт переносит настройки, черновики и заметки в файле, зашифрованном AES-256-GCM. Архив сейфа включается только при использовании собственного мастер-пароля; локальный ключ устройства не экспортируется.', 'Export transfers settings, drafts, and notes in an AES-256-GCM encrypted file. The vault is included only when a custom master password is configured; the device key is never exported.');
        get('aeon-backup-export').textContent = label('СКАЧАТЬ КОПИЮ', 'DOWNLOAD BACKUP');
        get('aeon-backup-import').textContent = label('ВОССТАНОВИТЬ ИЗ ФАЙЛА', 'RESTORE FROM FILE');
        get('aeon-backup-persistence-title').textContent = label('Хранение на устройстве', 'Keep data on this device');
        get('aeon-backup-persistence-description').textContent = label('Браузер может разрешить сайту попросить постоянное хранилище, чтобы снизить вероятность автоматического удаления данных. Это не заменяет экспорт резервных копий.', 'The browser may allow the site to request persistent storage to reduce the chance of automatic data eviction. This does not replace exporting backups.');
        get('aeon-backup-persistence').textContent = label('ЗАПРОСИТЬ ПОСТОЯННОЕ ХРАНЕНИЕ', 'REQUEST PERSISTENT STORAGE');
        get('aeon-backup-warning').textContent = language()==='uk' ? 'Важливо: автоматичні точки зберігаються в IndexedDB цього самого профілю браузера й не є незалежною копією пристрою. Для перенесення використовуйте зашифрований файл і зберігайте пароль окремо. Браузерне сховище може бути очищене користувачем або системою.' : language()==='en' ? 'Important: automatic restore points stay in this browser profile and are not an independent device backup. Use the encrypted file for transfer and store its password separately. Browser storage can be cleared by the user or the system.' : 'Важно: автоматические точки восстановления хранятся в IndexedDB этого профиля браузера и не являются независимой копией устройства. Для переноса используйте зашифрованный файл и храните пароль отдельно. Хранилище браузера может быть очищено пользователем или системой.';
        get('aeon-backup-select').querySelector('option').textContent = label('Выберите точку восстановления', 'Select a restore point');
    };
    const openPanel = () => {
        tabs.querySelectorAll('[data-tool-tab]').forEach(tab => tab.setAttribute('aria-selected', String(tab === button)));
        panels.querySelectorAll('[data-tool-panel]').forEach(item => item.hidden = item !== panel);
        panel.hidden = false;
        renderSnapshots().catch(error => setStatus(label('Хранилище недоступно: ', 'Storage unavailable: ') + error.message, true));
        updateStorageEstimate();
    };
    button.addEventListener('click', openPanel);
    tabs.querySelectorAll('[data-tool-tab]').forEach(tab => {
        if (tab !== button) tab.addEventListener('click', () => button.setAttribute('aria-selected', 'false'));
    });
    get('aeon-backup-select').addEventListener('change', event => {
        selectedSnapshot = event.target.value;
        get('aeon-backup-restore').disabled = !selectedSnapshot;
        get('aeon-backup-delete').disabled = !selectedSnapshot;
        updateStorageEstimate();
    });
    get('aeon-backup-create').addEventListener('click', () => createSnapshot(true).catch(error => setStatus(label('Не удалось создать точку: ', 'Could not create restore point: ') + error.message, true)));
    get('aeon-backup-restore').addEventListener('click', restoreSnapshot);
    get('aeon-backup-delete').addEventListener('click', deleteSelectedSnapshot);
    get('aeon-backup-export').addEventListener('click', () => exportBackup().catch(error => setStatus(label('Экспорт не выполнен: ', 'Export failed: ') + error.message, true)));
    get('aeon-backup-import').addEventListener('click', () => get('aeon-backup-file').click());
    get('aeon-backup-file').addEventListener('change', event => {
        const file = event.target.files?.[0];
        event.target.value = '';
        importBackup(file);
    });
    get('aeon-backup-persistence').addEventListener('click', async () => {
        if (!navigator.storage?.persist) {
            setStatus(label('Этот браузер не поддерживает запрос постоянного хранения.', 'This browser does not support persistent storage requests.'), true);
            return;
        }
        try {
            const granted = await navigator.storage.persist();
            setStatus(granted ? label('Браузер разрешил постоянное хранение.', 'The browser granted persistent storage.') : label('Браузер не предоставил постоянное хранение. Создавайте внешние копии.', 'The browser did not grant persistent storage. Keep external backups.'));
            await updateStorageEstimate();
        } catch (error) {
            setStatus(label('Не удалось запросить постоянное хранение.', 'Could not request persistent storage.'), true);
        }
    });
    const scheduleSnapshot = () => {
        if (captureTimer) clearTimeout(captureTimer);
        captureTimer = setTimeout(() => {
            captureTimer = null;
            createSnapshot(false).catch(() => {});
        }, 1400);
    };
    const hookStorage = () => {
        if (storageHooked || !window.Storage?.prototype) return;
        const prototype = Storage.prototype;
        const originalSet = prototype.setItem;
        const originalRemove = prototype.removeItem;
        const originalClear = prototype.clear;
        try {
            prototype.setItem = function (key, value) {
                const result = originalSet.call(this, key, value);
                if (this === localStorage && appKey(String(key))) scheduleSnapshot();
                return result;
            };
            prototype.removeItem = function (key) {
                const result = originalRemove.call(this, key);
                if (this === localStorage && appKey(String(key))) scheduleSnapshot();
                return result;
            };
            prototype.clear = function () {
                const entries = this === localStorage ? readEntries() : {};
                const hadAppData = Object.keys(entries).length > 0;
                if (captureTimer) {
                    clearTimeout(captureTimer);
                    captureTimer = null;
                }
                const result = originalClear.call(this);
                if (hadAppData) createSnapshot(false, entries).catch(() => {});
                return result;
            };
            storageHooked = true;
        } catch (error) {}
    };
    updateLanguage();
    window.addEventListener('aeon:languagechange', updateLanguage);
    hookStorage();
    window.addEventListener('pagehide', () => {
        if (captureTimer) clearTimeout(captureTimer);
        createSnapshot(false).catch(() => {});
    });
    setTimeout(() => createSnapshot(false).catch(error => setStatus(label('Локальные копии недоступны: ', 'Local backups are unavailable: ') + error.message, true)), 1800);
})();