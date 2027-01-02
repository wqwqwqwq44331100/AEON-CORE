const CACHE_NAME = 'aeon-core-shell-v55';
const BASE_PATH = new URL('./', self.location.href).pathname;
const APP_FILES = [
    BASE_PATH,
    BASE_PATH + 'index.html',
    BASE_PATH + 'ru/',
    BASE_PATH + 'ru/index.html',
    BASE_PATH + 'en/',
    BASE_PATH + 'en/index.html',
    BASE_PATH + 'uk/',
    BASE_PATH + 'uk/index.html',
    BASE_PATH + 'manifest.webmanifest',
    BASE_PATH + 'manifest.en.webmanifest',
    BASE_PATH + 'manifest.uk.webmanifest',
    BASE_PATH + 'icon.svg',
    BASE_PATH + 'AEON_CORE_Asset_Rights_Register_2027-01-01.png',
    BASE_PATH + 'AEON_CORE_Asset_Rights_Register_2027-01-01.html',
    BASE_PATH + 'AEON_CORE_Font_Rights_Register_2027-01-02.html',
    BASE_PATH + 'AEON_CORE_Font_Rights_Register_2027-01-02.svg',
    BASE_PATH + 'assets/css/01-foundation.css',
    BASE_PATH + 'assets/css/02-core-visuals.css',
    BASE_PATH + 'assets/css/03-archive-dialogs.css',
    BASE_PATH + 'assets/css/04-audio-workbench.css',
    BASE_PATH + 'assets/css/05-studio-security.css',
    BASE_PATH + 'assets/css/06-navigation-workspace.css',
    BASE_PATH + 'assets/css/07-controls-reading.css',
    BASE_PATH + 'assets/css/08-launch-visual-effects.css',
    BASE_PATH + 'assets/css/09-generated-content.css',
    BASE_PATH + 'assets/css/10-toolbox-local-features.css',
    BASE_PATH + 'assets/css/11-ambient-engine.css',
    BASE_PATH + 'assets/css/12-research-storyboard.css',
    BASE_PATH + 'assets/css/13-knowledge-graph.css',
    BASE_PATH + 'assets/css/14-aeon-axis.css?v=20270102-axis-v1',
    BASE_PATH + 'assets/fonts/AEON-Axis-Regular.woff2?v=20270102-axis-v1',
    BASE_PATH + 'assets/js/01-core-engine.js?v=20270102-semantic-core-v1',
    BASE_PATH + 'assets/js/02-studio-engine.js',
    BASE_PATH + 'assets/js/03-copyright-data.js',
    BASE_PATH + 'assets/js/04-audio-engine.js',
    BASE_PATH + 'assets/js/05-core-renderer.js?v=20270101-writing-modes-v9',
    BASE_PATH + 'assets/js/06-navigation.js',
    BASE_PATH + 'assets/js/07-reading-tools.js',
    BASE_PATH + 'assets/js/08-launch-controller.js',
    BASE_PATH + 'assets/js/09-core-depth.js',
    BASE_PATH + 'assets/js/10-local-profile.js',
    BASE_PATH + 'assets/js/11-interface-plus.js',
    BASE_PATH + 'assets/js/12-workspace-tabs.js',
    BASE_PATH + 'assets/js/13-workbench-tools.js',
    BASE_PATH + 'assets/js/14-studio-presets.js',
    BASE_PATH + 'assets/js/15-site-policy.js',
    BASE_PATH + 'assets/js/16-profile-transfer.js',
    BASE_PATH + 'assets/js/17-command-tools.js',
    BASE_PATH + 'assets/js/18-command-shortcuts.js',
    BASE_PATH + 'assets/js/19-toolbox.js',
    BASE_PATH + 'assets/js/20-service-worker.js',
    BASE_PATH + 'assets/js/21-language.js?v=20270102-axis-semantic-v5',
    BASE_PATH + 'assets/js/22-text-comparison.js',
    BASE_PATH + 'assets/js/23-sha256-checker.js',
    BASE_PATH + 'assets/js/24-local-backup.js',
    BASE_PATH + 'assets/js/25-generation-context.js',
    BASE_PATH + 'assets/js/26-local-customization.js',
    BASE_PATH + 'assets/js/27-prompt-library.js',
    BASE_PATH + 'assets/js/28-ambient-engine.js',
    BASE_PATH + 'assets/js/29-research-lab.js',
    BASE_PATH + 'assets/js/30-storyboard-studio.js',
    BASE_PATH + 'assets/js/31-knowledge-graph.js'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(APP_FILES))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys()
            .then(keys => Promise.all(keys.filter(key => key.startsWith('aeon-core-shell-') && key !== CACHE_NAME).map(key => caches.delete(key))))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', event => {
    const request = event.request;
    if (request.method !== 'GET') return;
    const url = new URL(request.url);
    if (url.origin !== self.location.origin) return;
    if (request.mode === 'navigate') {
        event.respondWith(
            fetch(request)
                .then(response => {
                    if (response && response.ok) {
                        const copy = response.clone();
                        caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
                    }
                    return response;
                })
                .catch(async () => {
                    const cached = await caches.match(request);
                    return cached || caches.match(BASE_PATH + 'index.html') || new Response('Страница недоступна без подключения к сети.', {status:503, headers:{'Content-Type':'text/plain; charset=utf-8'}});
                })
        );
        return;
    }
    if (url.pathname.startsWith(BASE_PATH)) {
        event.respondWith(
            caches.match(request).then(cached => {
                if (cached) return cached;
                return fetch(request).then(response => {
                    if (response && response.ok && response.type === 'basic') {
                        const copy = response.clone();
                        caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
                    }
                    return response;
                });
            })
        );
    }
});

self.addEventListener('message', event => {
    if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});
