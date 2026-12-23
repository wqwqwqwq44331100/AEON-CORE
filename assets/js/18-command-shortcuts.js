
(() => {
    const trigger = document.getElementById('aeon-command-trigger');
    if (!trigger || document.getElementById('aeon-shortcuts-open')) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.id = 'aeon-shortcuts-open';
    button.textContent = 'Клавиши';
    button.setAttribute('aria-haspopup','dialog');
    trigger.insertAdjacentElement('afterend',button);
    const dialog = document.createElement('dialog');
    dialog.id = 'aeon-shortcuts-dialog';
    dialog.setAttribute('aria-labelledby','aeon-shortcuts-title');
    dialog.innerHTML = '<h2 id="aeon-shortcuts-title">Горячие клавиши</h2><ul><li><span>Палитра команд</span><kbd>Ctrl / ⌘ + K</kbd></li><li><span>Следующий синтез</span><kbd>→ / Пробел</kbd></li><li><span>Предыдущий блок</span><kbd>←</kbd></li><li><span>Дзен-режим</span><kbd>Z</kbd></li><li><span>Сохранить блок</span><kbd>S</kbd></li><li><span>Скопировать ссылку</span><kbd>L</kbd></li><li><span>Закрыть окно</span><kbd>Esc</kbd></li></ul><button type="button" id="aeon-shortcuts-close">Закрыть</button>';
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
