import { Plus } from 'lucide-react';

interface CreateProjectCardProps {
  onClick: () => void;
}

export function CreateProject({ onClick }: CreateProjectCardProps) {
  return (
    <button
      onClick={onClick}
      className="
        group relative overflow-hidden rounded-[20px] 
        bg-white/[0.05] backdrop-blur-xl border border-white/10 
        p-6 cursor-pointer w-full h-full min-h-[160px]
        transition-all duration-300 
        hover:bg-white/[0.08] hover:border-white/20 hover:-translate-y-1
        hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]
      "
    >
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/[0.05] via-transparent to-purple-500/[0.05] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center justify-center h-full">
        {/* Plus Icon */}
        <div className="mb-3 p-3 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 transition-transform duration-300 group-hover:scale-110">
          <Plus className="text-blue-400" size={24} />
        </div>

        {/* Text */}
        <p className="text-white/80 font-medium">Create project</p>
      </div>
    </button>
  );
}
