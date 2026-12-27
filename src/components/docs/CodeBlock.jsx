import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { useJellyPop } from '../../hooks/useJellyPop.js';

export function CodeBlock({ code = '', language = 'jsx', title }) {
  const [copied, setCopied] = useState(false);
  const { triggerPop } = useJellyPop();

  const handleCopy = async (event) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      triggerPop(event, '#22c55e', 6);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      const area = document.createElement('textarea');
      area.value = code;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      area.remove();
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div
      className="relative overflow-hidden rounded-[20px] border border-white/15 shadow-xl"
      style={{ background: 'var(--code-bg)', color: 'var(--code-ink)' }}
    >
      <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f8a]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#ffcc4d]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#5ce18c]" />
          <span className="ml-2 font-mono text-[11px] opacity-65">{title || language}</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="jelly-hover-wobble inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 font-display text-xs font-semibold text-white transition hover:bg-white/20"
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          <span>{copied ? 'Copied!' : 'Copy'}</span>
        </button>
      </div>
      <pre className="m-0 max-w-full overflow-x-auto p-4 font-mono text-xs leading-relaxed sm:text-[13px]">
        <code>{code}</code>
      </pre>
    </div>
  );
}
