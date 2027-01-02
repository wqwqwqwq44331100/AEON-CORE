
(() => {
    const language=()=>document.documentElement.lang==='en'?'en':document.documentElement.lang==='uk'?'uk':'ru';
    const t=(ru,en,uk)=>language()==='en'?en:language()==='uk'?uk:ru;
    const core = document.getElementById('core-render');
    if (!core) return;
    const bindPinControl = () => {
        const box = core.querySelector('.text-box');
        const meta = box?.querySelector('.meta-info');
        if (!box || !meta || meta.querySelector('.aeon-pin-toggle')) return;
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'aeon-pin-toggle';
        button.setAttribute('aria-label', t('Закрепить или открепить текстовую панель','Pin or unpin the text panel','Закріпити або відкріпити текстову панель'));
        button.setAttribute('aria-pressed', 'true');
        meta.appendChild(button);
        button.addEventListener('click', () => {
            box.classList.toggle('aeon-text-freeflow');
            syncPinControl();
        });
        syncPinControl();
    };
    const syncPinControl = () => {
        const box = core.querySelector('.text-box');
        const button = core.querySelector('.aeon-pin-toggle');
        if (!box || !button) return;
        const desktop = window.matchMedia('(min-width: 1121px) and (min-height: 560px)').matches;
        const pinned = desktop && !box.classList.contains('aeon-text-freeflow');
        button.setAttribute('aria-pressed', String(pinned));
        button.setAttribute('aria-label',t('Закрепить или открепить текстовую панель','Pin or unpin the text panel','Закріпити або відкріпити текстову панель'));
        button.textContent = pinned ? t('⌖ ТЕКСТ ЗАКРЕПЛЁН','⌖ TEXT PINNED','⌖ ТЕКСТ ЗАКРІПЛЕНО') : t('⌖ ЗАКРЕПИТЬ ТЕКСТ','⌖ PIN TEXT','⌖ ЗАКРІПИТИ ТЕКСТ');
        button.title = pinned ? t('Открепить текстовую панель','Unpin the text panel','Відкріпити текстову панель') : t('Закрепить текстовую панель при прокрутке','Pin the text panel while scrolling','Закріпити текстову панель під час прокручування');
    };
    window.addEventListener('resize', syncPinControl, {passive: true});
    window.addEventListener('aeon:languagechange',syncPinControl);
    bindPinControl();
    if ('MutationObserver' in window) {
        const observer = new MutationObserver(() => requestAnimationFrame(bindPinControl));
        observer.observe(core, {childList: true, subtree: true});
    }
    const bindArchiveDepth = root => {
        if (!root?.querySelectorAll) return;
        const finePointer = window.matchMedia && window.matchMedia('(hover:hover) and (pointer:fine)').matches;
        if (!finePointer) return;
        const nodes = [];
        if (root.matches?.('.arch-img-wrap')) nodes.push(root);
        root.querySelectorAll('.arch-img-wrap').forEach(node => nodes.push(node));
        nodes.forEach(node => {
            if (node.dataset.aeonDepthBound === 'true') return;
            node.dataset.aeonDepthBound = 'true';
            node.addEventListener('pointermove', event => {
                if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
                const rect = node.getBoundingClientRect();
                if (!rect.width || !rect.height) return;
                const x = ((event.clientX - rect.left) / rect.width) * 100;
                const y = ((event.clientY - rect.top) / rect.height) * 100;
                node.style.setProperty('--mx', `${x.toFixed(1)}%`);
                node.style.setProperty('--my', `${y.toFixed(1)}%`);
            });
            node.addEventListener('pointerleave', () => {
                node.style.setProperty('--mx', '50%');
                node.style.setProperty('--my', '50%');
            });
        });
    };
    bindArchiveDepth(document);
    const archive = document.getElementById('archive-grid');
    if (archive && 'MutationObserver' in window) {
        const observer = new MutationObserver(records => records.forEach(record => record.addedNodes.forEach(node => {
            if (node.nodeType === 1) bindArchiveDepth(node);
        })));
        observer.observe(archive, {childList: true, subtree: true});
    }
})();
