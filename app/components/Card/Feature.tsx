import { LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  variant?: 'blue' | 'purple' | 'green' | 'orange' | 'neutral';
}

const variantStyles = {
  blue: {
    glow: 'hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]',
    iconBg: 'from-blue-500/20 to-blue-600/20',
    iconColor: 'text-blue-400',
  },
  purple: {
    glow: 'hover:shadow-[0_0_30px_rgba(147,51,234,0.15)]',
    iconBg: 'from-purple-500/20 to-purple-600/20',
    iconColor: 'text-purple-400',
  },
  green: {
    glow: 'hover:shadow-[0_0_30px_rgba(34,197,94,0.15)]',
    iconBg: 'from-green-500/20 to-green-600/20',
    iconColor: 'text-green-400',
  },
  orange: {
    glow: 'hover:shadow-[0_0_30px_rgba(249,115,22,0.15)]',
    iconBg: 'from-orange-500/20 to-orange-600/20',
    iconColor: 'text-orange-400',
  },
  neutral: {
    glow: 'hover:shadow-[0_0_30px_rgba(255,255,255,0.08)]',
    iconBg: 'from-white/10 to-white/5',
    iconColor: 'text-white/70',
  },
};

export function Feature({
  icon: Icon,
  title,
  description,
  variant = 'neutral',
}: FeatureCardProps) {
  const styles = variantStyles[variant];

  return (
    <div
      className={`
        group relative overflow-hidden rounded-[20px] 
        bg-white/[0.05] backdrop-blur-xl border border-white/10 
        p-6
        transition-all duration-300 
        hover:bg-white/[0.08] hover:border-white/20 hover:-translate-y-1
        ${styles.glow}
      `}
    >
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] via-transparent to-white/[0.02] pointer-events-none" />

      <div className="relative z-10">
        {/* Icon */}
        <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${styles.iconBg} mb-4`}>
          <Icon className={styles.iconColor} size={24} />
        </div>

        {/* Title */}
        <h3 className="text-lg font-semibold text-white mb-2">
          {title}
        </h3>

        {/* Description */}
        <p className="text-white/60 text-sm leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}
