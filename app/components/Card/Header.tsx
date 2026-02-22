import { TrendingUp, Users, Target } from 'lucide-react';

interface HeaderCardProps {
  title?: string;
  subtitle?: string;
  variant?: 'neutral' | 'blue' | 'green' | 'purple' | 'orange';
}

export function Header({ 
  title = 'Welcome back, Marcus', 
  subtitle = "Here's what's happening with your projects today.",
  variant = 'neutral' 
}: HeaderCardProps) {
  const stats = [
    { icon: <TrendingUp size={20} />, label: 'Revenue', value: '$48,293', change: '+12.5%', color: 'text-green-400' },
    { icon: <Users size={20} />, label: 'Active Users', value: '12,483', change: '+8.2%', color: 'text-blue-400' },
    { icon: <Target size={20} />, label: 'Conversion', value: '3.24%', change: '+2.1%', color: 'text-purple-400' },
  ];

  return (
    <div className="relative overflow-hidden rounded-[20px] bg-white/[0.05] backdrop-blur-xl border border-white/10 p-8 shadow-2xl">
      {/* Gradient accent glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] via-transparent to-white/[0.02] pointer-events-none" />
      
      <div className="relative z-10">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">
            {title}
          </h2>
          <p className="text-white/60 text-base">
            {subtitle}
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col">
              <div className="flex items-center gap-2 mb-2 text-white/60">
                <span className={stat.color}>{stat.icon}</span>
                <span className="text-sm">{stat.label}</span>
              </div>
              <div className="flex items-baseline gap-3">
                <span className="text-2xl font-bold text-white">{stat.value}</span>
                <span className={`text-sm font-medium ${stat.color}`}>
                  {stat.change}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
