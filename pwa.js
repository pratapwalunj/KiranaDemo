// Install support: registers the service worker and shows an "Install app" button when the phone allows it.
(() => {
  const btn = document.getElementById('installBtn');
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  if ('serviceWorker' in navigator && /^https:|^http:\/\/(localhost|127\.0\.0\.1)/.test(location.href)) {
    navigator.serviceWorker.register('sw.js').catch(() => { /* not allowed here (e.g. inside a preview frame) */ });
  }
  if (standalone || !btn) return;
  let prompt = null;
  addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); prompt = e; btn.hidden = false; });
  addEventListener('appinstalled', () => { btn.hidden = true; toast('App installed. Open it from your home screen.'); });
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  if (ios) btn.hidden = false;
  btn.addEventListener('click', async () => {
    if (prompt) { prompt.prompt(); await prompt.userChoice; prompt = null; btn.hidden = true; return; }
    sheet(`<h2>Install on iPhone</h2><span>1. Tap the <b>Share</b> button (square with arrow) in Safari.</span><span>2. Choose <b>Add to Home Screen</b>.</span><span>3. Tap <b>Add</b>.</span>`);
  });
})();
