
(() => {
    if (!('serviceWorker' in navigator)) return;
    if (location.protocol !== 'https:' && location.hostname !== 'localhost') return;
    window.addEventListener('load', () => {
        navigator.serviceWorker.register(new URL('../sw.js', document.baseURI).href,{scope:new URL('../', document.baseURI).pathname}).catch(() => {});
    });
})();
