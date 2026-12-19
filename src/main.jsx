import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Immediately remove preloader once React mounts (if fast, user sees zero flash)
const preloader = document.getElementById('app-preloader');
if (preloader) {
  preloader.remove();
}
