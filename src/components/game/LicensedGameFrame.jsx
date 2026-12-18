import { useEffect, useRef, useState } from 'react';
import { arcadeDocument, arcadeStorageLimit } from './arcadeSandbox';

function parseStorage(value) {
  if (typeof value !== 'string' || value.length > arcadeStorageLimit) return null;
  const parsed = JSON.parse(value);
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
  return Object.values(parsed).every((entry) => typeof entry === 'string') ? parsed : null;
}

function readStorage(key) {
  try {
    return parseStorage(localStorage.getItem(key)) ?? {};
  } catch {
    return {};
  }
}

export function LicensedGameFrame({ game }) {
  const [html, setHtml] = useState(null);
  const [error, setError] = useState(false);
  const iframe = useRef(null);
  const key = `gamehub:arcade:${game.id}`;

  useEffect(() => {
    function save(event) {
      if (event.origin !== 'null' || event.source !== iframe.current?.contentWindow) return;
      const { type, value } = event.data ?? {};
      if (type !== 'gamehub:arcade-storage') return;
      try {
        if (parseStorage(value)) localStorage.setItem(key, value);
      } catch {
        // The current game session can keep using its isolated storage.
      }
    }
    window.addEventListener('message', save);
    return () => window.removeEventListener('message', save);
  }, [key]);

  useEffect(() => {
    const controller = new AbortController();
    fetch(game.buildUrl, { signal: controller.signal })
      .then((response) => {
        if (!response.ok || !response.headers.get('content-type')?.startsWith('text/plain')) {
          throw new Error('Invalid game release');
        }
        return response.text();
      })
      .then((content) => {
        if (!controller.signal.aborted) setHtml(arcadeDocument(content, readStorage(key)));
      })
      .catch(() => {
        if (!controller.signal.aborted) setError(true);
      });
    return () => controller.abort();
  }, [game.buildUrl, key]);

  if (!html) {
    return (
      <div className="grid h-full place-items-center p-5 text-center text-hub-200" role="status">
        {error ? 'This game could not load. Restart the player to try again.' : `Loading ${game.shortTitle}…`}
      </div>
    );
  }

  return (
    <iframe
      ref={iframe}
      title={`Play ${game.shortTitle}`}
      srcDoc={html}
      className="block h-full w-full border-0"
      sandbox="allow-scripts allow-pointer-lock"
      allow="fullscreen; gamepad"
    />
  );
}
