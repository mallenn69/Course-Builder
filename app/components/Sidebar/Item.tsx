interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  variant?: 'active' | 'inactive';
  onClick?: () => void;
}

export function Item({ icon, label, variant = 'inactive', onClick }: SidebarItemProps) {
  const isActive = variant === 'active';

  return (
    <button
      onClick={onClick}
      className={`
        w-full flex items-center gap-3 px-3 py-2.5 rounded-xl
        transition-all duration-200 text-sm font-medium
        ${
          isActive
            ? 'bg-white/10 text-white shadow-lg shadow-blue-500/20 border border-white/20'
            : 'text-white/60 hover:text-white hover:bg-white/5'
        }
      `}
    >
      <span className={isActive ? 'text-blue-400' : ''}>
        {icon}
      </span>
      <span>{label}</span>
    </button>
  );
}
