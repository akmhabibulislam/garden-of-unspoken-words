import React from 'react';

interface NarratorTextProps {
  title?: string;
  eyebrow?: string;
  paragraphs: string[];
  className?: string;
  compact?: boolean;
}

export const NarratorText: React.FC<NarratorTextProps> = ({
  title,
  eyebrow,
  paragraphs,
  className = '',
  compact = false,
}) => {
  return (
    <div
      aria-live="polite"
      className={`glass-midnight rounded-2xl px-5 py-5 sm:px-7 sm:py-6 ${className}`}
    >
      {eyebrow && (
        <p className="mb-1.5 font-sans text-[11px] uppercase tracking-[0.26em] text-[#D7B778]/80">
          {eyebrow}
        </p>
      )}
      {title && (
        <h3 className="mb-3 font-display text-lg tracking-wide text-[#EAD4A6] sm:text-xl">
          {title}
        </h3>
      )}
      <div className="mb-3 flex items-center gap-3 opacity-60">
        <span className="h-px flex-1 bg-gradient-to-r from-[#D7B778]/60 to-transparent" />
        <span className="text-[10px] text-[#D7B778]">✦</span>
        <span className="h-px flex-1 bg-gradient-to-l from-[#D7B778]/60 to-transparent" />
      </div>
      <div
        className={`space-y-3 font-serif leading-relaxed text-[#E9DDE0]/95 ${
          compact ? 'text-[1.02rem] sm:text-[1.08rem]' : 'text-[1.08rem] sm:text-[1.2rem]'
        }`}
      >
        {paragraphs.map((p, idx) => (
          <p key={idx} className="m-0">
            {p}
          </p>
        ))}
      </div>
    </div>
  );
};
