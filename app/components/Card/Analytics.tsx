interface Activity {
  title: string;
  time: string;
  type: string;
  color: string;
}

interface AnalyticsCardProps {
  title?: string;
  variant?: 'neutral' | 'blue' | 'green' | 'purple' | 'orange';
}

export function Analytics({ 
  title = 'Recent Activity',
  variant = 'neutral' 
}: AnalyticsCardProps) {
  const activities: Activity[] = [
    { title: 'New project created', time: '2 hours ago', type: 'Project', color: 'bg-blue-500' },
    { title: 'Course completed', time: '5 hours ago', type: 'Learning', color: 'bg-green-500' },
    { title: 'Payment received', time: '1 day ago', type: 'Billing', color: 'bg-purple-500' },
    { title: 'Analytics report ready', time: '2 days ago', type: 'Report', color: 'bg-orange-500' },
  ];

  const variantStyles = {
    neutral: 'bg-white/[0.05] hover:bg-white/[0.08]',
    blue: 'bg-[rgba(59,130,246,0.10)] hover:bg-[rgba(59,130,246,0.12)]',
    green: 'bg-[rgba(16,185,129,0.10)] hover:bg-[rgba(16,185,129,0.12)]',
    purple: 'bg-[rgba(139,92,246,0.10)] hover:bg-[rgba(139,92,246,0.12)]',
    orange: 'bg-[rgba(249,115,22,0.10)] hover:bg-[rgba(249,115,22,0.12)]'
  };

  const glowStyles = {
    neutral: 'hover:shadow-xl',
    blue: 'hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]',
    green: 'hover:shadow-[0_0_30px_rgba(16,185,129,0.15)]',
    purple: 'hover:shadow-[0_0_30px_rgba(139,92,246,0.15)]',
    orange: 'hover:shadow-[0_0_30px_rgba(249,115,22,0.15)]'
  };

  return (
    <div className={`rounded-[20px] ${variantStyles[variant]} backdrop-blur-xl border border-white/10 p-6 transition-all duration-300 hover:border-white/20 ${glowStyles[variant]}`}>
      <h3 className="text-lg font-semibold text-white mb-4">{title}</h3>
      
      <div className="space-y-4">
        {activities.map((activity, index) => (
          <div key={index} className="flex items-start gap-3">
            <div className={`w-2 h-2 rounded-full ${activity.color} mt-2 flex-shrink-0`} />
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-medium">{activity.title}</p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-white/50 text-xs">{activity.type}</span>
                <span className="text-white/30 text-xs">•</span>
                <span className="text-white/50 text-xs">{activity.time}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
