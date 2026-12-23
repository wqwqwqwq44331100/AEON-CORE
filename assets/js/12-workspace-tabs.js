
(() => {
    const nav = document.getElementById('site-nav');
    const navLinks = [...document.querySelectorAll('.site-nav-links [data-section-link]')];
    const panels = {
        'core-render': ['workspace-intro', 'core-render', 'aeon-core-workbench'],
        'studio': ['studio'],
        'archive': ['archive'],
        'security-center': ['security-center'],
    };
    const allPanelIds = [...new Set(Object.values(panels).flat())];
    const getPanel = id => document.getElementById(id);
    allPanelIds.forEach(id => {
        const panel = getPanel(id);
        if (panel) {
            panel.dataset.aeonTabPanel = Object.keys(panels).find(key => panels[key].includes(id)) || 'core-render';
            if (panel.tagName !== 'MAIN') panel.setAttribute('role', 'tabpanel');
        }
    });
    const tabList = document.querySelector('.site-nav-links');
    if (tabList) tabList.setAttribute('role', 'tablist');
    navLinks.forEach((link, index) => {
        const id = link.dataset.sectionLink;
        link.setAttribute('role', 'tab');
        link.setAttribute('aria-controls', id);
        link.setAttribute('aria-selected', 'false');
        link.tabIndex = index === 0 ? 0 : -1;
    });
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let activeTab = 'core-render';
    const persistTab = key => {
        try { localStorage.setItem('aeonCoreActiveWorkspaceTab_v1', key); } catch (error) {}
    };
    const setTab = (key, shouldScroll = true, shouldPersist = true) => {
        if (!Object.prototype.hasOwnProperty.call(panels, key)) key = 'core-render';
        activeTab = key;
        allPanelIds.forEach(id => {
            const panel = getPanel(id);
            if (!panel) return;
            const visible = panels[key].includes(id);
            panel.hidden = !visible;
            panel.setAttribute('aria-hidden', String(!visible));
            panel.classList.toggle('aeon-tab-enter', visible);
        });
        navLinks.forEach(link => {
            const selected = link.dataset.sectionLink === key;
            link.classList.toggle('is-active', selected);
            link.setAttribute('aria-selected', String(selected));
            link.tabIndex = selected ? 0 : -1;
        });
        document.body.dataset.aeonActiveTab = key;
        if (shouldPersist) persistTab(key);
        if (key === 'archive' && typeof drawLib === 'function') drawLib();
        if (key === 'security-center') document.getElementById('security-refresh')?.click();
        if (key === 'core-render') requestAnimationFrame(() => window.aeonUpdateCoreWorkbench?.());
        if (shouldScroll) {
            const target = key === 'core-render' ? getPanel('workspace-intro') : getPanel(key);
            requestAnimationFrame(() => {
                const top = nav ? nav.getBoundingClientRect().height : 0;
                const targetTop = target ? target.getBoundingClientRect().top + window.scrollY : 0;
                window.scrollTo({ top: Math.max(0, targetTop - top - 6), behavior: reducedMotion ? 'auto' : 'smooth' });
            });
        }
    };
    window.aeonOpenTab = key => setTab(key, true, true);
    document.addEventListener('click', event => {
        const link = event.target.closest('a[data-section-link], a[href="#core-render"], a[href="#studio"], a[href="#archive"], a[href="#security-center"]');
        if (link) {
            const key = link.dataset.sectionLink || (link.getAttribute('href') || '').slice(1);
            if (panels[key]) {
                event.preventDefault();
                event.stopPropagation();
                event.stopImmediatePropagation();
                setTab(key, true, true);
                return;
            }
        }
        const archiveButton = event.target.closest('[data-aeon-tab-target="archive"]');
        if (archiveButton) {
            event.preventDefault();
            event.stopPropagation();
            event.stopImmediatePropagation();
            setTab('archive', true, true);
        }
    }, true);
    tabList?.addEventListener('keydown', event => {
        if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
        const current = navLinks.indexOf(document.activeElement);
        if (current < 0) return;
        event.preventDefault();
        let next = current;
        if (event.key === 'ArrowRight') next = (current + 1) % navLinks.length;
        if (event.key === 'ArrowLeft') next = (current - 1 + navLinks.length) % navLinks.length;
        if (event.key === 'Home') next = 0;
        if (event.key === 'End') next = navLinks.length - 1;
        navLinks[next]?.focus();
        setTab(navLinks[next].dataset.sectionLink, true, true);
    });
    document.querySelectorAll('.header-actions #security-nav-btn').forEach(button => button.remove());
    document.querySelectorAll('.header-actions button').forEach(button => {
        const label = button.textContent.trim().toLowerCase();
        if (label === 'студия') button.remove();
        if (button.querySelector('#arc-counter')) {
            button.removeAttribute('onclick');
            button.dataset.aeonTabTarget = 'archive';
        }
    });
    const savedTab = (() => {
        try { return localStorage.getItem('aeonCoreActiveWorkspaceTab_v1') || 'core-render'; } catch (error) { return 'core-render'; }
    })();
    setTab(savedTab, false, false);
    if (savedTab === 'archive' && typeof drawLib === 'function') drawLib();
})();
