
(() => {
    const $ = (selector, root = document) => root.querySelector(selector);
    const language=()=>['en','uk'].includes(window.AEON_LANG)?window.AEON_LANG:['en','uk'].includes(document.documentElement.lang)?document.documentElement.lang:'ru';
    const t=(ru,en,uk)=>language()==='en'?en:language()==='uk'?uk:ru;
    const numberLocale=()=>language()==='en'?'en-US':language()==='uk'?'uk-UA':'ru-RU';
    const output = $('#studio-output');
    const outputPanel = $('.studio-output-panel');
    if (!output || !outputPanel || $('#aeon-reader-overlay')) return;

    const notify = message => {
        try { if (typeof showToast === 'function') showToast(message); } catch (error) {}
    };
    const countWords = value => {
        const cleaned = String(value || '').trim();
        return cleaned ? cleaned.split(/\s+/u).length : 0;
    };
    const updateStats = () => {
        const value = output.value || '';
        const words = countWords(value);
        const symbols = [...value].length;
        const paragraphs = value.trim() ? value.trim().split(/\n\s*\n/u).length : 0;
        const wordsNode = $('#aeon-stat-words');
        const charsNode = $('#aeon-stat-chars');
        const paragraphsNode = $('#aeon-stat-paragraphs');
        if (wordsNode) wordsNode.textContent = words.toLocaleString(numberLocale());
        if (charsNode) charsNode.textContent = symbols.toLocaleString(numberLocale());
        if (paragraphsNode) paragraphsNode.textContent = paragraphs.toLocaleString(numberLocale());
    };

    const stats = document.createElement('div');
    stats.className = 'aeon-output-stats';
    stats.setAttribute('aria-live', 'polite');
    const updateStatsLabels=()=>{stats.innerHTML=`<span>${t('СЛОВА','WORDS','СЛОВА')} <strong id="aeon-stat-words">0</strong></span><span>${t('СИМВОЛЫ','CHARACTERS','СИМВОЛИ')} <strong id="aeon-stat-chars">0</strong></span><span>${t('АБЗАЦЫ','PARAGRAPHS','АБЗАЦИ')} <strong id="aeon-stat-paragraphs">0</strong></span>`;updateStats();};
    updateStatsLabels();
    output.insertAdjacentElement('afterend', stats);

    const actionRow = $('.studio-export-row', outputPanel);
    const makeButton = (id, label, title) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'btn';
        button.id = id;
        button.textContent = label;
        button.title = title;
        return button;
    };
    if (actionRow) {
        actionRow.append(
            makeButton('aeon-reader-open', t('РЕЖИМ ЧТЕНИЯ','READING MODE','РЕЖИМ ЧИТАННЯ'), t('Открыть текст в удобном режиме чтения','Open the text in a comfortable reading view','Відкрити текст у зручному режимі читання')),
            makeButton('aeon-text-download', t('СКАЧАТЬ TXT','DOWNLOAD TXT','ЗАВАНТАЖИТИ TXT'), t('Сохранить сгенерированный текст в TXT','Save generated text as a TXT file','Зберегти згенерований текст у TXT-файл'))
        );
    }

    const overlay = document.createElement('div');
    overlay.className = 'aeon-reader-overlay';
    overlay.id = 'aeon-reader-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML = `<section class="aeon-reader-dialog" role="dialog" aria-modal="true" aria-labelledby="aeon-reader-title"><header class="aeon-reader-head"><div class="aeon-reader-head-copy"><span class="aeon-reader-kicker">AEON CORE • ${t('ПРОСТРАНСТВО ЧТЕНИЯ','READING SPACE','ПРОСТІР ЧИТАННЯ')}</span><h2 class="aeon-reader-title" id="aeon-reader-title">${t('Чтение материала','Reading view','Читання матеріалу')}</h2></div><button type="button" class="btn btn-icon" id="aeon-reader-close" aria-label="${t('Закрыть режим чтения','Close reading view','Закрити режим читання')}">×</button></header><div class="aeon-reader-toolbar"><button type="button" class="btn" id="aeon-reader-smaller">A− ${t('МЕНЬШЕ','SMALLER','МЕНШЕ')}</button><button type="button" class="btn" id="aeon-reader-larger">A+ ${t('БОЛЬШЕ','LARGER','БІЛЬШЕ')}</button><button type="button" class="btn" id="aeon-reader-leading">${t('ИНТЕРВАЛ','LINE SPACING','ІНТЕРВАЛ')}</button><button type="button" class="btn" id="aeon-reader-copy">${t('КОПИРОВАТЬ','COPY','КОПІЮВАТИ')}</button><button type="button" class="btn" id="aeon-reader-print">${t('ПЕЧАТЬ','PRINT','ДРУК')}</button></div><article class="aeon-reader-content" id="aeon-reader-content" tabindex="0"></article><footer class="aeon-reader-foot" id="aeon-reader-foot">${t('Текст отображается с сохранением абзацев и переносов строк.','Text is displayed with paragraphs and line breaks preserved.','Текст відображається зі збереженням абзаців і переносів рядків.')}</footer></section>`;
    document.body.appendChild(overlay);

    const readerContent = $('#aeon-reader-content');
    const readerTitle = $('#aeon-reader-title');
    const readerFoot = $('#aeon-reader-foot');
    const closeButton = $('#aeon-reader-close');
    const openButton = $('#aeon-reader-open');
    let readerFontSize = 18;
    let readerLeading = 1.82;
    let previousFocus = null;

    const updateReaderFoot=()=>{
        const value=output.value.trim();
        readerFoot.textContent=overlay.classList.contains('is-open')&&value?String(countWords(value).toLocaleString(numberLocale())+' '+t('слов','words','слів')+' • '+[...value].length.toLocaleString(numberLocale())+' '+t('символов','characters','символів')+' • AEON CORE'):t('Текст отображается с сохранением абзацев и переносов строк.','Text is displayed with paragraphs and line breaks preserved.','Текст відображається зі збереженням абзаців і переносів рядків.');
    };
    const updateReaderLanguage=()=>{
        updateStatsLabels();
        const kicker=$('.aeon-reader-kicker');
        if(kicker)kicker.textContent='AEON CORE • '+t('ПРОСТРАНСТВО ЧТЕНИЯ','READING SPACE','ПРОСТІР ЧИТАННЯ');
        if(!readerTitle.dataset.customTitle)readerTitle.textContent=t('Чтение материала','Reading view','Читання матеріалу');
        closeButton.setAttribute('aria-label',t('Закрыть режим чтения','Close reading view','Закрити режим читання'));
        if(openButton){
            openButton.textContent=t('РЕЖИМ ЧТЕНИЯ','READING MODE','РЕЖИМ ЧИТАННЯ');
            openButton.title=t('Открыть текст в удобном режиме чтения','Open the text in a comfortable reading view','Відкрити текст у зручному режимі читання');
            openButton.setAttribute('aria-label',openButton.title);
        }
        const downloadButton=$('#aeon-text-download');
        if(downloadButton){
            downloadButton.textContent=t('СКАЧАТЬ TXT','DOWNLOAD TXT','ЗАВАНТАЖИТИ TXT');
            downloadButton.title=t('Сохранить сгенерированный текст в TXT','Save generated text as a TXT file','Зберегти згенерований текст у TXT-файл');
            downloadButton.setAttribute('aria-label',downloadButton.title);
        }
        $('#aeon-reader-smaller').textContent='A− '+t('МЕНЬШЕ','SMALLER','МЕНШЕ');
        $('#aeon-reader-larger').textContent='A+ '+t('БОЛЬШЕ','LARGER','БІЛЬШЕ');
        $('#aeon-reader-leading').textContent=t('ИНТЕРВАЛ','LINE SPACING','ІНТЕРВАЛ');
        $('#aeon-reader-copy').textContent=t('КОПИРОВАТЬ','COPY','КОПІЮВАТИ');
        $('#aeon-reader-print').textContent=t('ПЕЧАТЬ','PRINT','ДРУК');
        const help=$('#aeon-topic-help');
        if(help)help.textContent=t('Уточняйте тему конкретным вопросом, периодом, регионом или аудиторией. Чем яснее исходная задача, тем последовательнее получится материал.','Clarify the topic with a specific question, time period, region, or audience. The clearer the starting point, the more coherent the result.','Уточнюйте тему конкретним запитанням, періодом, регіоном або аудиторією. Що чіткіше сформульовано початкове завдання, то послідовнішим буде результат.');
        updateReaderFoot();
    };
    try {
        const saved = JSON.parse(localStorage.getItem('aeon_reader_preferences') || '{}');
        if (Number.isFinite(saved.fontSize)) readerFontSize = Math.min(26, Math.max(15, saved.fontSize));
        if (Number.isFinite(saved.leading)) readerLeading = Math.min(2.2, Math.max(1.5, saved.leading));
    } catch (error) {}
    const applyReaderSettings = () => {
        overlay.style.setProperty('--aeon-reader-size', `${readerFontSize}px`);
        overlay.style.setProperty('--aeon-reader-leading', String(readerLeading));
        try {
            localStorage.setItem('aeon_reader_preferences', JSON.stringify({fontSize: readerFontSize, leading: readerLeading}));
        } catch (error) {}
    };
    const openReader = () => {
        const value = output.value.trim();
        if (!value) {
            notify(t('Сначала создайте материал','Create some material first','Спочатку створіть матеріал'));
            return;
        }
        previousFocus = document.activeElement;
        readerContent.textContent = value;
        const topic = $('#studio-topic')?.value.trim();
        readerTitle.textContent = topic ? topic.slice(0, 100) : t('Чтение материала','Reading view','Читання матеріалу');
        readerTitle.dataset.customTitle=topic?'true':'';
        applyReaderSettings();
        overlay.classList.add('is-open');
        overlay.setAttribute('aria-hidden', 'false');
        document.body.classList.add('aeon-reader-open');
        updateReaderFoot();
        closeButton.focus();
    };
    const closeReader = () => {
        overlay.classList.remove('is-open');
        overlay.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('aeon-reader-open');
        if (previousFocus && typeof previousFocus.focus === 'function') previousFocus.focus();
    };
    const saveText = () => {
        const value = output.value.trim();
        if (!value) {
            notify(t('Сначала создайте материал','Create some material first','Спочатку створіть матеріал'));
            return;
        }
        const safeTopic = ($('#studio-topic')?.value || 'material').trim().replace(/[^\p{L}\p{N}_-]+/gu, '_').slice(0, 48) || 'material';
        const blob = new Blob([value], {type: 'text/plain;charset=utf-8'});
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement('a');
        anchor.href = url;
        anchor.download = `AEON_${safeTopic}_${new Date().toISOString().slice(0,10)}.txt`;
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1200);
        notify(t('Текст сохранён в TXT','Text saved as TXT','Текст збережено у TXT'));
    };
    const copyReaderText = async () => {
        const value = output.value;
        if (!value.trim()) return;
        try {
            if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(value);
            else {
                const temporary = document.createElement('textarea');
                temporary.value = value;
                temporary.style.position = 'fixed';
                temporary.style.opacity = '0';
                document.body.appendChild(temporary);
                temporary.select();
                document.execCommand('copy');
                temporary.remove();
            }
            notify(t('Текст скопирован','Text copied','Текст скопійовано'));
        } catch (error) {
            notify(t('Не удалось скопировать текст','Could not copy the text','Не вдалося скопіювати текст'));
        }
    };
    const printReaderText = () => {
        const value = output.value.trim();
        if (!value) return;
        const printWindow = window.open('', '_blank');
        if (!printWindow) {
            notify(t('Разрешите открытие окна для печати','Allow the print window to open','Дозвольте відкрити вікно для друку'));
            return;
        }
        const pre = printWindow.document.createElement('pre');
        pre.textContent = value;
        pre.style.cssText = 'white-space:pre-wrap;overflow-wrap:anywhere;font:16px/1.7 Georgia,serif;color:#111;max-width:760px;margin:40px auto;padding:0 24px;';
        const title = printWindow.document.createElement('title');
        title.textContent = t('AEON CORE — материал','AEON CORE — material','AEON CORE — матеріал');
        printWindow.document.head.appendChild(title);
        const style = printWindow.document.createElement('style');
        style.textContent = '@page{margin:18mm}body{margin:0;font-family:Georgia,serif}';
        printWindow.document.head.appendChild(style);
        printWindow.document.body.appendChild(pre);
        printWindow.focus();
        setTimeout(() => {
            try { printWindow.print(); } catch (error) {}
        }, 250);
    };

    openButton?.addEventListener('click', openReader);
    $('#aeon-text-download')?.addEventListener('click', saveText);
    closeButton.addEventListener('click', closeReader);
    $('#aeon-reader-smaller').addEventListener('click', () => {
        readerFontSize = Math.max(15, readerFontSize - 1);
        applyReaderSettings();
    });
    $('#aeon-reader-larger').addEventListener('click', () => {
        readerFontSize = Math.min(26, readerFontSize + 1);
        applyReaderSettings();
    });
    $('#aeon-reader-leading').addEventListener('click', () => {
        readerLeading = readerLeading >= 2.05 ? 1.58 : Number((readerLeading + .12).toFixed(2));
        applyReaderSettings();
    });
    $('#aeon-reader-copy').addEventListener('click', copyReaderText);
    $('#aeon-reader-print').addEventListener('click', printReaderText);
    overlay.addEventListener('click', event => {
        if (event.target === overlay) closeReader();
    });
    document.addEventListener('keydown', event => {
        if (!overlay.classList.contains('is-open')) return;
        if (event.key === 'Escape') {
            event.preventDefault();
            closeReader();
            return;
        }
        if (event.key === 'Tab') {
            const controls = [...overlay.querySelectorAll('button:not([disabled]), [tabindex="0"]')];
            const first = controls[0];
            const last = controls[controls.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        }
    });

    updateStats();
    updateReaderLanguage();
    window.addEventListener('aeon:languagechange',updateReaderLanguage);
    const status = $('#studio-output-status');
    if (status && 'MutationObserver' in window) {
        new MutationObserver(updateStats).observe(status, {childList: true, subtree: true, characterData: true});
    }
    const categorySelect = $('#studio-category');
    if (categorySelect) {
        const topicField = $('#studio-topic');
        if (topicField) topicField.setAttribute('aria-describedby', 'aeon-topic-help');
        const help = document.createElement('div');
        help.id = 'aeon-topic-help';
        help.className = 'studio-source-hint';
        help.textContent = t('Уточняйте тему конкретным вопросом, периодом, регионом или аудиторией. Чем яснее исходная задача, тем последовательнее получится материал.','Clarify the topic with a specific question, time period, region, or audience. The clearer the starting point, the more coherent the result.','Уточнюйте тему конкретним запитанням, періодом, регіоном або аудиторією. Що чіткіше сформульовано початкове завдання, то послідовнішим буде результат.');
        const categoryContainer = categorySelect.closest('.studio-field-grid');
        if (categoryContainer && !$('#aeon-topic-help')) categoryContainer.insertAdjacentElement('afterend', help);
    }

    document.querySelectorAll('.quote-content, .quote-explanation, .visual-caption, .studio-lead, .studio-note, .security-card, .arch-text-wrap, #modal-text').forEach(element => {
        element.setAttribute('data-layout-guard', 'true');
    });
})();

