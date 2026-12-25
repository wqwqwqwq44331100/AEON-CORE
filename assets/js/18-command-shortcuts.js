
(() => {
    const language=()=>document.documentElement.lang==='en'?'en':document.documentElement.lang==='uk'?'uk':'ru';
    const t=(ru,en,uk)=>language()==='en'?en:language()==='uk'?uk:ru;
    const trigger = document.getElementById('aeon-command-trigger');
    if (!trigger || document.getElementById('aeon-shortcuts-open')) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.id = 'aeon-shortcuts-open';
    button.textContent = t('Клавиши','Shortcuts','Клавіші');
    button.setAttribute('aria-haspopup','dialog');
    trigger.insertAdjacentElement('afterend',button);
    const dialog = document.createElement('dialog');
    dialog.id = 'aeon-shortcuts-dialog';
    dialog.setAttribute('aria-labelledby','aeon-shortcuts-title');
    dialog.innerHTML = `<h2 id="aeon-shortcuts-title">${t('Горячие клавиши','Keyboard shortcuts','Гарячі клавіші')}</h2><ul><li><span>${t('Палитра команд','Command palette','Палітра команд')}</span><kbd>Ctrl / ⌘ + K</kbd></li><li><span>${t('Следующий синтез','Next synthesis','Наступний синтез')}</span><kbd>→ / ${t('Пробел','Space','Пробіл')}</kbd></li><li><span>${t('Предыдущий блок','Previous block','Попередній блок')}</span><kbd>←</kbd></li><li><span>${t('Дзен-режим','Zen mode','Режим дзен')}</span><kbd>Z</kbd></li><li><span>${t('Сохранить блок','Save block','Зберегти блок')}</span><kbd>S</kbd></li><li><span>${t('Скопировать ссылку','Copy link','Скопіювати посилання')}</span><kbd>L</kbd></li><li><span>${t('Закрыть окно','Close dialog','Закрити вікно')}</span><kbd>Esc</kbd></li></ul><button type="button" id="aeon-shortcuts-close">${t('Закрыть','Close','Закрити')}</button>`;
    document.body.appendChild(dialog);
    button.addEventListener('click',() => dialog.showModal());
    dialog.querySelector('button').addEventListener('click',() => dialog.close());
    dialog.addEventListener('click',event => {
        if (event.target === dialog) {
            const rect = dialog.getBoundingClientRect();
            if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
        }
    });
})();
