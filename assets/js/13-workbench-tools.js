
(() => {
    const core = document.getElementById('core-render');
    const panel = document.getElementById('aeon-core-workbench');
    if (!core || !panel) return;
    panel.dataset.aeonTabPanel = 'core-render';
    panel.setAttribute('role', 'tabpanel');
    const language=()=>document.documentElement.lang==='en'?'en':document.documentElement.lang==='uk'?'uk':'ru';
    const t=(ru,en,uk)=>language()==='en'?en:language()==='uk'?uk:ru;
    const activeTab = document.body.dataset.aeonActiveTab || 'core-render';
    panel.hidden = activeTab !== 'core-render';
    panel.setAttribute('aria-hidden', String(panel.hidden));
    const questions = {
        ru: ['Какая предпосылка этого рассуждения нуждается в отдельной проверке?','Как изменится вывод, если поменять исходные условия?','Какой пример лучше всего подтверждает или опровергает центральный тезис?','Какие альтернативные объяснения могут описать то же явление?','Где проходит граница применимости этого вывода?','Какое понятие стоит определить точнее, прежде чем двигаться дальше?'],
        en: ['Which assumption in this line of reasoning needs to be examined separately?','How would the conclusion change if the initial conditions were different?','Which example best supports or challenges the central thesis?','Which alternative explanations could account for the same phenomenon?','Where are the limits of this conclusion’s applicability?','Which concept should be defined more precisely before proceeding?'],
        uk: ['Яке припущення в цьому міркуванні потрібно перевірити окремо?','Як зміниться висновок, якщо змінити початкові умови?','Який приклад найкраще підтверджує або заперечує центральну тезу?','Які альтернативні пояснення можуть описати те саме явище?','Де проходять межі застосування цього висновку?','Яке поняття варто визначити точніше, перш ніж рухатися далі?']
    };
    const english = () => language()==='en';
    const questionSet = () => questions[language()];
    let questionIndex = 0;
    let passportText = '';
    const setText = (id, value) => { const node = document.getElementById(id); if (node) node.textContent = value; };
    const wordsOf = value => String(value || '').trim().match(/[A-Za-zА-Яа-яЁёІіЇїЄєҐґ0-9]+/g) || [];
    const update = () => {
        const q = typeof currentBlock !== 'undefined' ? currentBlock : null;
        if (!q) return;
        const full = [q.text, q.explanation, q.dialectic, q.phenomenology, q.corollary, q.axiom, q.manifest].filter(Boolean).join(' ');
        const tokens = wordsOf(full);
        const minutes = Math.max(1, Math.ceil(tokens.length / 190));
        const domain = String(q.categoryLabel || q.domain || t('Общая тема','General topic','Загальна тема'));
        setText('aeon-workbench-domain', domain);
        setText('aeon-workbench-words', String(tokens.length));
        setText('aeon-workbench-time', `${minutes} ${t('мин','min','хв')}`);
        setText('aeon-workbench-id', String(q.id || '—'));
        setText('aeon-workbench-state', t('БЛОК АКТИВЕН','BLOCK ACTIVE','БЛОК АКТИВНИЙ'));
        const stop = new Set('этот эта это эти того также чтобы если когда как или либо при для над под между после перед через может могут является являются было были быть будет будут есть нет она они оно его её их мы вы они что где как уже еще ещё лишь только очень более менее данный данная данного такой такая такие собой себя всех всех'.split(' '));
        const count = new Map();
        wordsOf(full.toLowerCase()).forEach(token => {
            if (token.length < 5 || stop.has(token)) return;
            count.set(token, (count.get(token) || 0) + 1);
        });
        const top = [...count.entries()].sort((a,b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0,7).map(item => item[0]);
        const tagBox = document.getElementById('aeon-workbench-tags');
        if (tagBox) {
            tagBox.replaceChildren();
            (top.length ? top : [domain.toLowerCase()]).forEach(tag => {
                const chip = document.createElement('span');
                chip.className = 'aeon-workbench-tag';
                chip.textContent = tag;
                tagBox.appendChild(chip);
            });
        }
        const lead = String(q.text || '').replace(/[\r\n]+/g,' ').trim();
        passportText = language()==='en'
            ? [`AEON CORE — IDEA BLOCK PASSPORT`,`Topic: ${q.subjectWord || domain}`,`Area: ${domain}`,`ID: ${q.id || '—'}`,`Length: ${tokens.length} words`,`Estimated reading time: ${minutes} min`,`Key concepts: ${top.join(', ') || domain}`,`Main thesis: ${lead}`,`Context: ${q.explanation || ''}`].join('\n\n')
            : language()==='uk'
                ? [`AEON CORE — ПАСПОРТ СМИСЛОВОГО БЛОКУ`,`Тема: ${q.subjectWord || domain}`,`Галузь: ${domain}`,`ID: ${q.id || '—'}`,`Обсяг: ${tokens.length} слів`,`Орієнтовний час читання: ${minutes} хв`,`Ключові поняття: ${top.join(', ') || domain}`,`Основна теза: ${lead}`,`Контекст: ${q.explanation || ''}`].join('\n\n')
                : [`AEON CORE — ПАСПОРТ СМЫСЛОВОГО БЛОКА`,`Тема: ${q.subjectWord || domain}`,`Направление: ${domain}`,`ID: ${q.id || '—'}`,`Объём: ${tokens.length} слов`,`Ориентировочное время чтения: ${minutes} мин`,`Ключевые понятия: ${top.join(', ') || domain}`,`Основной тезис: ${lead}`,`Контекст: ${q.explanation || ''}`].join('\n\n');
        setText('aeon-workbench-question-text', questionSet()[questionIndex % questionSet().length]);
    };
    const toast = message => { if (typeof showToast === 'function') showToast(message); };
    const copy = async value => {
        try {
            if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(value);
            else {
                const area = document.createElement('textarea');
                area.value = value;
                area.style.position = 'fixed';
                area.style.opacity = '0';
                document.body.appendChild(area);
                area.select();
                document.execCommand('copy');
                area.remove();
            }
            toast(t('Паспорт скопирован','Passport copied','Паспорт скопійовано'));
        } catch (error) { toast(t('Не удалось скопировать материал','Could not copy the material','Не вдалося скопіювати матеріал')); }
    };
    window.aeonUpdateCoreWorkbench = update;
    window.addEventListener('aeon:languagechange', update);
    document.getElementById('aeon-workbench-copy')?.addEventListener('click', () => {
        update();
        if (passportText) copy(passportText);
    });
    document.getElementById('aeon-workbench-reading')?.addEventListener('click', () => {
        const button = core.querySelector('.aeon-reader-tools-toggle');
        if (button) button.click();
        else toast(t('Инструменты чтения появятся после загрузки блока','Reading tools will appear after the block loads','Інструменти читання з’являться після завантаження блока'));
    });
    document.getElementById('aeon-workbench-question')?.addEventListener('click', () => {
        questionIndex = (questionIndex + 1) % questions.length;
        setText('aeon-workbench-question-text', questionSet()[questionIndex]);
    });
    if ('MutationObserver' in window) new MutationObserver(() => requestAnimationFrame(update)).observe(core, {childList:true,subtree:true,characterData:true});
    update();
})();
