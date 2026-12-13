'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';

/** Shows the email with a copy button, because mailto: does nothing on many work laptops. */
export function CopyEmail({ email, copiedText }: { email: string; copiedText: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <div className="relative inline-flex max-w-full items-center gap-1 rounded-full border border-line/15 bg-card p-1 pl-5">
      <a href={`mailto:${email}`} className="truncate font-mono text-sm text-ink/90 hover:text-ink">
        {email}
      </a>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy ${email}`}
        className="ml-2 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-ink px-3.5 py-2 text-sm font-medium text-paper transition-colors hover:bg-ink/85"
      >
        {copied ? <Check size={15} /> : <Copy size={15} />}
        {copied ? copiedText : 'Copy'}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? `${copiedText}: ${email}` : ''}
      </span>
    </div>
  );
}
