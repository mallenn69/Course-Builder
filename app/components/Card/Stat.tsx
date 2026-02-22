interface StatCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  trend?: string;
  accentColor?: string;
  description?: string;
  size?: 'small' | 'medium' | 'large';
  variant?: 'neutral' | 'blue' | 'green' | 'purple' | 'orange';
}

export function Stat({ 
  title, 
  value, 
  icon, 
  trend, 
  accentColor = 'text-blue-400',
  description,
  size = 'medium',
  variant = 'neutral'
}: StatCardProps) {
  const variantStyles = {
    neutral: 'bg-white/[0.05]',
    blue: 'bg-[rgba(59,130,246,0.10)]',
    green: 'bg-[rgba(16,185,129,0.10)]',
    purple: 'bg-[rgba(139,92,246,0.10)]',
    orange: 'bg-[rgba(249,115,22,0.10)]'
  };

  const glowStyles = {
    neutral: 'hover:shadow-xl',
    blue: 'hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]',
    green: 'hover:shadow-[0_0_30px_rgba(16,185,129,0.15)]',
    purple: 'hover:shadow-[0_0_30px_rgba(139,92,246,0.15)]',
    orange: 'hover:shadow-[0_0_30px_rgba(249,115,22,0.15)]'
  };

  return (
    <div className={`group relative overflow-hidden rounded-[20px] ${variantStyles[variant]} backdrop-blur-xl border border-white/10 p-6 transition-all duration-300 hover:border-white/20 ${glowStyles[variant]} hover:-translate-y-1`}>
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      
      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className={`p-2.5 rounded-xl bg-white/5 ${accentColor}`}>
            {icon}
          </div>
          {trend && (
            <span className={`text-sm font-medium ${accentColor}`}>
              {trend}
            </span>
          )}
        </div>

        {/* Content */}
        <div>
          <p className="text-white/60 text-sm mb-1">{title}</p>
          <p className="text-2xl font-bold text-white mb-2">{value}</p>
          {description && (
            <p className="text-white/50 text-xs">{description}</p>
          )}
        </div>
      </div>
    </div>
  );
}
