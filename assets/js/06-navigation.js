
(() => {
    const nav = document.getElementById('site-nav');
    const backTop = document.getElementById('back-to-top');
    const links = [...document.querySelectorAll('[data-section-link]')];
    const sections = ['core-render', 'studio', 'archive', 'security-center'].map(id => document.getElementById(id)).filter(Boolean);
    if (backTop) backTop.addEventListener('click', () => window.scrollTo({top: 0, behavior: 'smooth'}));
    const updateScrollUI = () => {
        if (backTop) backTop.classList.toggle('is-visible', window.scrollY > 520);
        if (nav) nav.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', updateScrollUI, {passive: true});
    updateScrollUI();
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(entries => {
            const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
            if (!visible) return;
            links.forEach(link => link.classList.toggle('is-active', link.dataset.sectionLink === visible.target.id));
        }, {rootMargin: '-20% 0px -58% 0px', threshold: [0, .15, .35, .6]});
        sections.forEach(section => observer.observe(section));
    }
    links.forEach(link => link.addEventListener('click', event => {
        const target = document.getElementById(link.dataset.sectionLink);
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start'});
    }));
    const studio = document.getElementById('studio');
    if (studio) {
        studio.setAttribute('aria-labelledby', 'studio-section-title');
        const title = studio.querySelector('.studio-title');
        if (title && !title.id) title.id = 'studio-section-title';
    }
    const archive = document.getElementById('archive');
    if (archive) archive.setAttribute('aria-labelledby', 'archive-section-title');
    const archiveTitle = document.querySelector('.archive-title');
    if (archiveTitle && !archiveTitle.id) archiveTitle.id = 'archive-section-title';
    const security = document.getElementById('security-center');
    if (security) security.setAttribute('aria-labelledby', 'security-section-title');
    const securityTitle = security?.querySelector('.studio-title');
    if (securityTitle && !securityTitle.id) securityTitle.id = 'security-section-title';
})();
