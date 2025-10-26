import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface NeuroButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  disabled?: boolean;
  href?: string;
  target?: string;
}

export const NeuroButton = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  size = 'md',
  className,
  disabled = false,
  href,
  target
}: NeuroButtonProps) => {
  const baseClasses = "btn-neuro text-center inline-flex items-center justify-center cursor-pointer border-0";
  
  const variants = {
    primary: "text-university-navy hover:text-university-navy",
    secondary: "text-university-gray hover:text-university-navy"
  };
  
  const sizes = {
    sm: "px-6 py-3 text-sm",
    md: "px-8 py-4 text-base",
    lg: "px-10 py-5 text-lg"
  };

  const classes = cn(
    baseClasses,
    variants[variant],
    sizes[size],
    disabled && "opacity-50 cursor-not-allowed",
    className
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        className={classes}
        onClick={disabled ? undefined : onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      className={classes}
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};