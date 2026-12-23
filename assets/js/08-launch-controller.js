
(() => {
    const screen = document.getElementById('init-screen');
    const acknowledgement = document.getElementById('copyright-gate-ack');
    const startButton = document.getElementById('init-start');
    if (!screen || !acknowledgement || !startButton) return;

    const syncGate = () => {
        startButton.disabled = !acknowledgement.checked;
        startButton.setAttribute('aria-disabled', String(startButton.disabled));
    };

    acknowledgement.addEventListener('change', syncGate);
    syncGate();

    const originalInit = window.initSystem;
    if (typeof originalInit === 'function') {
        window.initSystem = function () {
            if (!acknowledgement.checked) {
                acknowledgement.focus();
                const notice = document.querySelector('.copyright-gate');
                notice?.classList.remove('gate-attention');
                void notice?.offsetWidth;
                notice?.classList.add('gate-attention');
                try { if (typeof showToast === 'function') showToast('Ознакомьтесь с уведомлением об авторских правах'); } catch (error) {}
                return;
            }
            screen.classList.add('is-starting');
            startButton.disabled = true;
            originalInit.apply(this, arguments);
        };
    }

    const animateImages = root => {
        if (!root || !root.querySelectorAll) return;
        root.querySelectorAll('.visual-box canvas, .arch-img-wrap canvas, #studio-preview-canvas, img').forEach((image, index) => {
            if (image.dataset.aeonMotionReady === 'true') return;
            image.dataset.aeonMotionReady = 'true';
            image.style.setProperty('--aeon-image-delay', `${(index % 5) * 180}ms`);
        });
    };

    animateImages(document);
    if ('MutationObserver' in window) {
        const observer = new MutationObserver(records => {
            records.forEach(record => record.addedNodes.forEach(node => {
                if (node.nodeType === 1) animateImages(node);
            }));
        });
        observer.observe(document.body, {childList: true, subtree: true});
    }

    document.addEventListener('keydown', event => {
        if (!screen || screen.style.display === 'none' || screen.dataset.initialized === 'true') return;
        if ((event.key === 'Enter' || event.key === ' ') && event.target === acknowledgement) {
            event.preventDefault();
            acknowledgement.checked = !acknowledgement.checked;
            syncGate();
        }
    });
})();
