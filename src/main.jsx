import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles/globals.css';
import App from './App.jsx';

// NOTE: React.StrictMode is intentionally removed because @react-three/fiber v9
// does not support double-invocation in React 19 StrictMode — the Canvas silently
// fails to initialize its WebGL context on the second mount, producing a black screen.
createRoot(document.getElementById('root')).render(
  <App />
);
