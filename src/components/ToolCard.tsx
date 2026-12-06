import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass } from 'lucide-react';
import { ToolDefinition } from '../data/toolsRegistry';
import { getCategoryById } from '../data/categories';
import { ToolIcon } from './ToolIcon';

export function ToolCard({ tool }: { tool: ToolDefinition }) {
  const cat = getCategoryById(tool.category);
  return (
    <Link
      to={`/tools/${tool.slug}`}
      className="group flex flex-col justify-between rounded-2xl border border-[#E3EDF1] dark:border-[#1E3E50] bg-white dark:bg-[#132B39] p-5 hover:border-[#14A3A8] dark:hover:border-[#29C2C6] hover:shadow-[0_10px_30px_-14px_rgba(11,114,133,0.22)] transition-all duration-200"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#0B7285]/10 dark:bg-[#14A3A8]/15 text-[#0B7285] dark:text-[#5EEAD4] flex items-center justify-center shrink-0 group-hover:bg-[#0B7285] group-hover:text-white transition-colors">
            <ToolIcon name={tool.icon} className="w-5 h-5" />
          </div>
          <span className="font-num text-[11px] font-medium text-[#72828E] dark:text-[#8EA5B4]">
            #{String(tool.id).padStart(2, '0')}
          </span>
        </div>

        <h3 className="mt-4 text-base font-bold text-[#172C3A] dark:text-white group-hover:text-[#0B7285] dark:group-hover:text-[#5EEAD4] transition-colors">
          {tool.name}
        </h3>
        <p className="mt-1.5 text-sm text-[#72828E] dark:text-[#9AB0BE] leading-relaxed line-clamp-2">
          {tool.shortDesc}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-[#E3EDF1]/80 dark:border-[#1E3E50] flex items-center justify-between text-xs">
        <span className="text-[#72828E] dark:text-[#8EA5B4] truncate">{cat.shortName}</span>
        <span className="inline-flex items-center gap-1 font-semibold text-[#0B7285] dark:text-[#29C2C6] whitespace-nowrap shrink-0">
          Open tool <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackGradient = 'from-[#0B7285] to-[#14A3A8]',
}: {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  fallbackGradient?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br ${fallbackGradient} text-white p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Compass className="w-8 h-8 opacity-85 mb-2" />
        <span className="text-sm font-semibold tracking-tight">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
