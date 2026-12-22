import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Keep the browser's install prompt so the "Get the app" page can show it later
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  window.__shusthoInstallPrompt = e;
  window.dispatchEvent(new Event('shustho-install-ready'));
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);


// Register the service worker so the site can be installed as an app on phones
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}
