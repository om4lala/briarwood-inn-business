import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Reveal styles apply only when the script runs, so the page still reads without it.
document.documentElement.classList.add('js');

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);