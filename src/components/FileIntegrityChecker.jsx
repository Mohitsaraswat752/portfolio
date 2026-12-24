import { useState, useEffect, useRef } from 'react';
import { ShieldCheck, ShieldAlert, Shield, RotateCcw } from 'lucide-react';

const INITIAL_SAMPLE = 'config.env — integrity baseline check';

function isWebCryptoSupported() {
  return (
    typeof globalThis !== 'undefined' &&
    typeof globalThis.crypto !== 'undefined' &&
    typeof globalThis.crypto.subtle !== 'undefined' &&
    typeof globalThis.crypto.subtle.digest === 'function'
  );
}

async function computeSha256Hex(value) {
  const encoder = new TextEncoder();
  const data = encoder.encode(value);
  const digestBuffer = await globalThis.crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(digestBuffer));
  return hashArray.map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

export default function FileIntegrityChecker() {
  const [input, setInput] = useState(INITIAL_SAMPLE);
  const [currentHash, setCurrentHash] = useState('');
  const [baselineHash, setBaselineHash] = useState(null);
  const [isHashing, setIsHashing] = useState(false);
  const [cryptoSupported] = useState(() => isWebCryptoSupported());
  const [hashError, setHashError] = useState(null);
  const requestIdRef = useRef(0);

  useEffect(() => {
    if (!cryptoSupported) return undefined;

    const currentRequestId = ++requestIdRef.current;
    setIsHashing(true);
    setHashError(null);

    computeSha256Hex(input)
      .then((hex) => {
        if (requestIdRef.current === currentRequestId) {
          setCurrentHash(hex);
          setIsHashing(false);
        }
      })
      .catch(() => {
        if (requestIdRef.current === currentRequestId) {
          setCurrentHash('');
          setHashError('Unable to compute SHA-256 hash in this browser context.');
          setIsHashing(false);
        }
      });

    return undefined;
  }, [input, cryptoSupported]);

  const byteCount = new TextEncoder().encode(input).length;

  let status = 'initial';
  if (baselineHash !== null && currentHash) {
    status = currentHash === baselineHash ? 'unchanged' : 'modified';
  }

  const handleSaveBaseline = () => {
    if (!currentHash || isHashing) return;
    setBaselineHash(currentHash);
  };

  const handleClearInput = () => {
    setInput('');
  };

  const statusMeta = {
    initial: {
      label: 'No baseline saved',
      detail: 'Click Save Baseline to snapshot the current hash.',
      Icon: Shield,
      className: 'border-border bg-background text-muted',
    },
    unchanged: {
      label: 'File unchanged',
      detail: 'Current SHA-256 digest matches the saved baseline.',
      Icon: ShieldCheck,
      className: 'border-success/45 bg-success/10 text-success',
    },
    modified: {
      label: 'File modified',
      detail: 'Current SHA-256 digest differs from the saved baseline.',
      Icon: ShieldAlert,
      className: 'border-danger/45 bg-danger/10 text-danger',
    },
  };

  const activeStatus = statusMeta[status];
  const StatusIcon = activeStatus.Icon;

  return (
    <section
      aria-label="Live SHA-256 File Integrity Checker"
      className="w-full overflow-hidden rounded-xl border border-border bg-surface shadow-panel"
    >
      {/* Terminal-inspired header bar */}
      <div className="flex items-center justify-between border-b border-border bg-background px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-accent" aria-hidden="true" />
          <h2 className="font-mono text-sm font-semibold tracking-tight text-foreground">
            File Integrity Check
          </h2>
        </div>
        <span className="font-mono text-xs text-muted">SHA-256</span>
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <p className="text-sm leading-relaxed text-muted">
          Save a baseline, then change one character.
        </p>

        {!cryptoSupported || hashError ? (
          <div
            role="alert"
            className="rounded-lg border border-warning/40 bg-warning/10 p-4 text-sm text-foreground"
          >
            <p className="font-medium text-warning">Web Crypto unavailable</p>
            <p className="mt-1 text-muted">
              {hashError ||
                'Your browser or connection does not expose crypto.subtle. Try opening this site over HTTPS or localhost.'}
            </p>
          </div>
        ) : (
          <>
            {/* Editable content input */}
            <div>
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <label
                  htmlFor="integrity-input"
                  className="font-mono text-xs font-medium uppercase tracking-wider text-muted"
                >
                  Simulated File Content
                </label>
                <span className="font-mono text-xs text-muted">
                  {byteCount} {byteCount === 1 ? 'byte' : 'bytes'}
                </span>
              </div>
              <textarea
                id="integrity-input"
                rows={3}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Type or paste content to hash..."
                spellCheck="false"
                className="w-full resize-y rounded-lg border border-border bg-background px-3 py-2.5 font-mono text-sm leading-relaxed text-foreground placeholder:text-muted focus:border-accent focus:outline-none"
              />
            </div>

            {/* Live SHA-256 output */}
            <div className="rounded-lg border border-border bg-background p-3">
              <div className="mb-1 flex items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-muted">
                  Current Hash
                </span>
                <span className="font-mono text-xs text-muted">
                  {isHashing ? 'Hashing...' : '64 hex chars'}
                </span>
              </div>
              <output
                htmlFor="integrity-input"
                aria-live="polite"
                className="block break-all font-mono text-xs leading-relaxed text-accent sm:text-[13px]"
              >
                {currentHash || '—'}
              </output>

              {baselineHash !== null && (
                <div className="mt-2.5 border-t border-border pt-2.5">
                  <span className="mb-0.5 block font-mono text-xs uppercase tracking-wider text-muted">
                    Saved Baseline
                  </span>
                  <code className="block break-all font-mono text-xs leading-relaxed text-muted">
                    {baselineHash}
                  </code>
                </div>
              )}
            </div>

            {/* Status indicator (icon + text + semantic green/red border & tint) */}
            <div
              role="status"
              aria-live="polite"
              className={`flex items-start gap-2.5 rounded-lg border px-3 py-2.5 ${activeStatus.className}`}
            >
              <StatusIcon size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-sm font-semibold leading-snug">
                  {activeStatus.label}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-foreground/80">
                  {activeStatus.detail}
                </p>
              </div>
            </div>

            {/* Controls */}
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleSaveBaseline}
                disabled={isHashing || !currentHash}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {baselineHash === null ? 'Save Baseline' : 'Save New Baseline'}
              </button>
              <button
                type="button"
                onClick={handleClearInput}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-border bg-background px-3.5 py-2 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
                aria-label="Clear input text"
              >
                <RotateCcw size={15} aria-hidden="true" />
                Clear
              </button>
            </div>
          </>
        )}

        <p className="font-mono text-xs text-muted">
          Runs locally via Web Crypto API — input never leaves your browser.
        </p>
      </div>
    </section>
  );
}
