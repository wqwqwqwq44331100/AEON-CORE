
(() => {
    const language=()=>['en','uk'].includes(window.AEON_LANG)?window.AEON_LANG:['en','uk'].includes(document.documentElement.lang)?document.documentElement.lang:'ru';
    const t=(ru,en,uk)=>language()==='en'?en:language()==='uk'?uk:ru;
    const updateAudioLanguage=()=>{
        const button=document.getElementById('music-next-track');
        if(!button)return;
        button.title=t('Создать следующую композицию','Create the next composition','Створити наступну композицію');
        button.setAttribute('aria-label',t('Создать следующую музыкальную композицию','Create the next music composition','Створити наступну музичну композицію'));
    };
    let musicManuallyPaused = false;
    const baseToggleAudio = window.toggleAudio;
    window.toggleAudio = async () => {
        musicManuallyPaused = Boolean(actx && actx.state === 'running');
        await baseToggleAudio();
    };

    const forceMusicTransition = () => {
        if (!actx || actx.state !== 'running' || !masterGain) {
            if (!actx || actx.state === 'closed') {
                window.toggleAudio();
                return;
            }
            actx.resume().then(() => forceMusicTransition()).catch(() => showToast(t('Браузер не разрешил продолжить воспроизведение','The browser did not allow playback to continue','Браузер не дозволив продовжити відтворення')));
            return;
        }
        const now = actx.currentTime;
        if (musicCurrentTrack && musicCurrentTrack.gain) {
            const oldTrack = musicCurrentTrack;
            oldTrack.gain.gain.cancelScheduledValues(now);
            oldTrack.gain.gain.setValueAtTime(Math.max(0.0001, oldTrack.gain.gain.value || 0.5), now);
            oldTrack.gain.gain.linearRampToValueAtTime(0.0001, now + 2.4);
            oldTrack.endAt = now + 2.6;
        }
        musicNextTrackAt = 0;
        createMusicTrack();
        showToast(t('Создана новая музыкальная композиция','A new music composition has been created','Створено нову музичну композицію'));
    };

    const headerActions = document.querySelector('.header-actions');
    const audioButton = document.getElementById('audio-toggle');
    if (headerActions && audioButton && !document.getElementById('music-next-track')) {
        const nextButton = document.createElement('button');
        nextButton.type = 'button';
        nextButton.id = 'music-next-track';
        nextButton.className = 'btn btn-icon music-next-track';
        nextButton.textContent = '↻';
        nextButton.title = t('Создать следующую композицию','Create the next composition','Створити наступну композицію');
        nextButton.setAttribute('aria-label',t('Создать следующую музыкальную композицию','Create the next music composition','Створити наступну музичну композицію'));
        nextButton.addEventListener('click', forceMusicTransition);
        audioButton.insertAdjacentElement('afterend', nextButton);
    }

    updateAudioLanguage();
    window.addEventListener('aeon:languagechange',updateAudioLanguage);
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden && !musicManuallyPaused && actx && actx.state === 'suspended') {
            actx.resume().then(() => {
                if (musicNextTrackAt && actx.currentTime >= musicNextTrackAt) createMusicTrack();
                syncAudioButton();
            }).catch(() => {});
        }
    });
    window.addEventListener('pageshow', () => {
        if (!musicManuallyPaused && actx && actx.state === 'suspended') {
            actx.resume().then(() => syncAudioButton()).catch(() => {});
        }
    });

    const revealSelector = '.visual-column, .text-box, .visual-caption, .philosophy-context, .studio-panel, .security-card, .arch-card, .preview-card, .visual-context-item, .philosophy-context-card';
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduceMotion && 'IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('aeon-visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -35px 0px' });
        const registerReveal = root => {
            if (!root || !root.querySelectorAll) return;
            const nodes = [];
            if (root.matches && root.matches(revealSelector)) nodes.push(root);
            root.querySelectorAll(revealSelector).forEach(node => nodes.push(node));
            nodes.forEach((node, index) => {
                if (node.dataset.aeonReveal === 'true') return;
                node.dataset.aeonReveal = 'true';
                node.classList.add('aeon-scroll-reveal');
                node.style.setProperty('--aeon-delay', `${Math.min(index % 5, 4) * 65}ms`);
                revealObserver.observe(node);
            });
        };
        registerReveal(document.body);
        if ('MutationObserver' in window) {
            const mutationObserver = new MutationObserver(records => {
                records.forEach(record => record.addedNodes.forEach(node => {
                    if (node.nodeType === 1) registerReveal(node);
                }));
            });
            mutationObserver.observe(document.body, { childList: true, subtree: true });
        }
    }

    const mainVisual = document.getElementById('core-render');
    if (mainVisual && 'MutationObserver' in window) {
        const visualObserver = new MutationObserver(() => {
            const box = document.getElementById('main-visual-box');
            if (!box || box.dataset.aeonTiltBound === 'true') return;
            box.dataset.aeonTiltBound = 'true';
            const supportsFinePointer = !window.matchMedia || window.matchMedia('(hover:hover) and (pointer:fine)').matches;
            if (!supportsFinePointer) return;
            box.addEventListener('pointermove', event => {
                if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
                const rect = box.getBoundingClientRect();
                if (!rect.width || !rect.height) return;
                const px = (event.clientX - rect.left) / rect.width;
                const py = (event.clientY - rect.top) / rect.height;
                box.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
                box.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
                box.style.transform = `perspective(1100px) rotateX(${((0.5 - py) * 5).toFixed(2)}deg) rotateY(${((px - 0.5) * 5).toFixed(2)}deg)`;
            });
            box.addEventListener('pointerleave', () => { box.style.transform = ''; });
        });
        visualObserver.observe(mainVisual, { childList: true });
    }

    window.addEventListener('resize', () => {
        document.documentElement.style.setProperty('--aeon-vh', `${window.innerHeight * 0.01}px`);
    }, { passive: true });
    document.documentElement.style.setProperty('--aeon-vh', `${window.innerHeight * 0.01}px`);

    if (typeof window.renderPhilosophyContext === 'undefined') window.renderPhilosophyContext = renderPhilosophyContext;
    if (typeof window.getPhilosophyContext === 'undefined') window.getPhilosophyContext = getPhilosophyContext;
})();
