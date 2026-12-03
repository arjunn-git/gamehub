import React, { useEffect, useRef, useState } from 'react';
import { ShieldCheck, ExternalLink, AlertTriangle, X, HardDrive, Monitor } from 'lucide-react';

/**
 * Validates that a download URL uses HTTPS and is well-formed.
 */
function isValidHttpsUrl(url) {
  if (!url || typeof url !== 'string') return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * Accessible native <dialog> for confirming an external official PC game download.
 * Never auto-executes files; verifies HTTPS source and displays third-party notice.
 */
export function DownloadConfirmDialog({ game, onClose }) {
  const dialogRef = useRef(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !game) return;
    if (!dialog.open) {
      dialog.showModal();
    }
  }, [game]);

  if (!game || !game.downloadInfo) return null;

  const { size, os, source, downloadUrl } = game.downloadInfo;
  const isHttps = isValidHttpsUrl(downloadUrl);

  const handleConfirmDownload = () => {
    if (!isHttps) {
      setError('Download destination failed HTTPS verification. Aborting redirect.');
      return;
    }
    window.open(downloadUrl, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      onClose={onClose}
      aria-labelledby="download-dialog-title"
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl bg-hub-900 border border-white/15 p-0 text-white shadow-2xl overflow-hidden"
    >
      <div className="p-6 sm:p-8 space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5 text-emerald-400">
            <ShieldCheck className="w-5 h-5 flex-shrink-0" />
            <span className="text-xs font-sans font-semibold tracking-[0.2em] uppercase">
              Verified Official Source
            </span>
          </div>
          <button
            type="button"
            autoFocus
            onClick={onClose}
            aria-label="Close download confirmation"
            className="w-8 h-8 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center text-hub-300 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div>
          <h2 id="download-dialog-title" className="font-display font-black text-2xl text-white uppercase">
            {game.title}
          </h2>
          <p className="text-xs text-hub-400 font-sans mt-1">
            {game.developer} · {game.publisher}
          </p>
        </div>

        <div className="rounded-xl bg-hub-950/70 border border-white/10 p-4 space-y-2.5 text-xs font-sans">
          <div className="flex items-center justify-between">
            <span className="text-hub-400 flex items-center gap-1.5">
              <HardDrive className="w-3.5 h-3.5" /> File Size
            </span>
            <span className="text-hub-100 font-semibold">{size}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-hub-400 flex items-center gap-1.5">
              <Monitor className="w-3.5 h-3.5" /> Supported OS
            </span>
            <span className="text-hub-100">{os.join(', ')}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-hub-400">Official Source</span>
            <span className="text-sky-300 font-semibold">{source}</span>
          </div>
        </div>

        {error && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300">
            <AlertTriangle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <p className="text-[11px] text-hub-400 font-sans leading-relaxed">
          You are being redirected to an external HTTPS publisher store ({source}). GAMEHUB does not host
          or automatically execute third-party installers.
        </p>

        <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-full border border-white/15 text-xs font-sans font-semibold uppercase tracking-wider text-hub-300 hover:text-white transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleConfirmDownload}
            disabled={!isHttps}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white text-hub-950 font-sans text-xs font-bold uppercase tracking-wider hover:bg-sky-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <span>Proceed to {source}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </dialog>
  );
}
