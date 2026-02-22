interface PrimaryButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'default' | 'ghost';
}

export function Primary({ children, onClick, variant = 'default' }: PrimaryButtonProps) {
  const variantStyles = {
    default: 'px-4 py-2 bg-white/10 hover:bg-white/15 text-white text-sm font-medium rounded-lg transition-all duration-200 border border-white/20 hover:border-white/30',
    ghost: 'px-4 py-2 bg-transparent hover:bg-white/5 text-white text-sm font-medium rounded-lg transition-all duration-200'
  };

  return (
    <button onClick={onClick} className={variantStyles[variant]}>
      {children}
    </button>
  );
}
