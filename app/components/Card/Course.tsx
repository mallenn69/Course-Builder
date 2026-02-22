interface CourseItem {
  name: string;
  progress: number;
  color: string;
}

interface CourseCardProps {
  title?: string;
  variant?: 'neutral' | 'blue' | 'green' | 'purple' | 'orange';
}

export function Course({ 
  title = 'Course Progress',
  variant = 'purple' 
}: CourseCardProps) {
  const courses: CourseItem[] = [
    { name: 'React Advanced Patterns', progress: 75, color: 'bg-blue-500' },
    { name: 'TypeScript Mastery', progress: 45, color: 'bg-purple-500' },
    { name: 'UI/UX Design Principles', progress: 90, color: 'bg-green-500' },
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
        {courses.map((course, index) => (
          <div key={index}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-white text-sm font-medium">{course.name}</span>
              <span className="text-white/60 text-sm">{course.progress}%</span>
            </div>
            <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
              <div
                className={`h-full ${course.color} rounded-full transition-all duration-500`}
                style={{ width: `${course.progress}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
