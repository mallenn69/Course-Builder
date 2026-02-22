import { ReactNode } from 'react';

interface ProjectCardProps {
  name: string;
  description: string;
  badge?: string;
  badgeColor?: 'blue' | 'green' | 'orange' | 'purple' | 'neutral';
  metadata?: string;
  variant?: 'blue' | 'purple' | 'green' | 'orange' | 'neutral';
}

const variantStyles = {
  blue: 'hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]',
  purple: 'hover:shadow-[0_0_30px_rgba(147,51,234,0.15)]',
  green: 'hover:shadow-[0_0_30px_rgba(34,197,94,0.15)]',
  orange: 'hover:shadow-[0_0_30px_rgba(249,115,22,0.15)]',
  neutral: 'hover:shadow-[0_0_30px_rgba(255,255,255,0.08)]',
};

const badgeStyles = {
  blue: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  green: 'bg-green-500/20 text-green-400 border-green-500/30',
  orange: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  purple: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  neutral: 'bg-white/10 text-white/70 border-white/20',
};

export function Project({
  name,
  description,
  badge,
  badgeColor = 'neutral',
  metadata,
  variant = 'neutral',
}: ProjectCardProps) {
  return (
    <div
      className={`
        group relative overflow-hidden rounded-[20px] 
        bg-white/[0.05] backdrop-blur-xl border border-white/10 
        p-6 cursor-pointer
        transition-all duration-300 
        hover:bg-white/[0.08] hover:border-white/20 hover:-translate-y-1
        ${variantStyles[variant]}
      `}
    >
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] via-transparent to-white/[0.02] pointer-events-none" />

      <div className="relative z-10">
        {/* Header with badge */}
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-lg font-semibold text-white">{name}</h3>
          {badge && (
            <span
              className={`
                px-2.5 py-1 rounded-lg text-xs font-medium border
                ${badgeStyles[badgeColor]}
              `}
            >
              {badge}
            </span>
          )}
        </div>

        {/* Description */}
        <p className="text-white/60 text-sm mb-3">{description}</p>

        {/* Metadata */}
        {metadata && (
          <p className="text-white/40 text-xs">{metadata}</p>
        )}
      </div>
    </div>
  );
}
