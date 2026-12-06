import React, { useState } from 'react';
import { Check, Copy, Download, RotateCcw, Info, ExternalLink } from 'lucide-react';
import { copyToClipboard, downloadTextFile } from '../utils/travelMath';

export interface ResultMetric {
  label: string;
  value: string;
  sublabel?: string;
  emphasis?: boolean;
}

export function ToolActionBar({
  onReset,
  copyText,
  downloadFilename,
  downloadContent,
  primaryActionLabel,
  onPrimaryAction,
}: {
  onReset?: () => void;
  copyText?: string;
  downloadFilename?: string;
  downloadContent?: string;
  primaryActionLabel?: string;
  onPrimaryAction?: () => void;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!copyText) return;
    const ok = await copyToClipboard(copyText);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleDownload = () => {
    if (!downloadContent) return;
    downloadTextFile(downloadFilename || 'rajtravelbox-result.txt', downloadContent);
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-[#E3EDF1] dark:border-[#1E3E50]">
      {primaryActionLabel && onPrimaryAction && (
        <button
          type="button"
          onClick={onPrimaryAction}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B7285] hover:bg-[#085A69] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {primaryActionLabel}
        </button>
      )}
      {copyText && (
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#0B1924] hover:border-[#14A3A8] text-[#172C3A] dark:text-[#ECF4F8] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {copied ? <Check className="w-4 h-4 text-[#14A3A8]" /> : <Copy className="w-4 h-4 text-[#72828E]" />}
          {copied ? 'Copied' : 'Copy Result'}
        </button>
      )}
      {downloadContent && (
        <button
          type="button"
          onClick={handleDownload}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#0B1924] hover:border-[#14A3A8] text-[#172C3A] dark:text-[#ECF4F8] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-4 h-4 text-[#72828E]" />
          Download
        </button>
      )}
      {onReset && (
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-[#72828E] hover:text-[#172C3A] dark:hover:text-white hover:bg-[#F5FAFC] dark:hover:bg-[#1E3E50]/50 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ml-auto"
        >
          <RotateCcw className="w-4 h-4" />
          Reset
        </button>
      )}
    </div>
  );
}

export function MetricGrid({ metrics }: { metrics: ResultMetric[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {metrics.map((m, idx) => (
        <div
          key={idx}
          className={`rounded-xl p-4 border transition-colors ${
            m.emphasis
              ? 'bg-gradient-to-br from-[#0B7285]/10 to-[#14A3A8]/10 border-[#14A3A8]/40 dark:from-[#0B7285]/25 dark:to-[#14A3A8]/15 dark:border-[#14A3A8]/50'
              : 'bg-[#F5FAFC] dark:bg-[#0B1924] border-[#E3EDF1] dark:border-[#1E3E50]'
          }`}
        >
          <div className="text-xs font-medium text-[#72828E] dark:text-[#9AB0BE]">{m.label}</div>
          <div
            className={`mt-1.5 font-num text-xl sm:text-2xl font-bold tracking-tight ${
              m.emphasis ? 'text-[#0B7285] dark:text-[#5EEAD4]' : 'text-[#172C3A] dark:text-white'
            }`}
          >
            {m.value}
          </div>
          {m.sublabel && <div className="mt-1 text-xs text-[#72828E] dark:text-[#8EA5B4]">{m.sublabel}</div>}
        </div>
      ))}
    </div>
  );
}

export function FieldLabel({ htmlFor, children }: { htmlFor?: string; children: React.ReactNode }) {
  return (
    <label
      htmlFor={htmlFor}
      className="block text-sm font-medium text-[#172C3A] dark:text-[#DCE8F0] mb-1.5"
    >
      {children}
    </label>
  );
}

export const INPUT_CLASS =
  'w-full rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-[#F5FAFC] dark:bg-[#0B1924] px-3.5 py-2.5 text-sm text-[#172C3A] dark:text-white placeholder:text-[#72828E] focus:outline-none focus:ring-2 focus:ring-[#14A3A8]/40 focus:border-[#14A3A8] transition-colors';

export function DataSourceNotice({
  source,
  sourceUrl,
  lastUpdated,
  isLive,
  warning,
}: {
  source: string;
  sourceUrl?: string;
  lastUpdated?: string;
  isLive?: boolean;
  warning?: string;
}) {
  return (
    <div className="rounded-xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-[#F5FAFC] dark:bg-[#0B1924] p-3.5 text-xs text-[#72828E] dark:text-[#9AB0BE] space-y-1.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 font-medium text-[#172C3A] dark:text-[#DCE8F0]">
          <Info className="w-3.5 h-3.5 text-[#14A3A8] shrink-0" />
          <span>Data Source: {source}</span>
          {sourceUrl && (
            <a
              href={sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#0B7285] dark:text-[#29C2C6] hover:underline ml-1"
            >
              Official Source <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
        <div className="flex items-center gap-2 font-num">
          {typeof isLive === 'boolean' && (
            <span>{isLive ? 'Live API Data' : 'Offline Reference / Estimate'}</span>
          )}
          {lastUpdated && (
            <>
              <span aria-hidden="true">·</span>
              <span>Updated: {lastUpdated}</span>
            </>
          )}
        </div>
      </div>
      {warning && <p className="text-[#DC742D] dark:text-[#F5C96A]">{warning}</p>}
    </div>
  );
}
