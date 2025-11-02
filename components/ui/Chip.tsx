import React from 'react';
import { cn } from '@/lib/utils';

interface ChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  variant?: 'default' | 'active' | 'outline';
  size?: 'sm' | 'md';
}

const Chip = React.forwardRef<HTMLSpanElement, ChipProps>(
  ({ className, variant = 'default', size = 'md', children, ...props }, ref) => {
    const variants: Record<typeof variant, string> = {
      default: 'bg-gray-100 text-gray-700 hover:bg-gray-200',
      active: 'bg-persimmon text-white hover:bg-brick',
      outline: 'border border-sand text-dark-umber hover:bg-sand hover:text-white',
    };

    const sizes: Record<typeof size, string> = {
      sm: 'px-2 py-1 text-xs',
      md: 'px-3 py-1.5 text-sm',
    };

    const classes = cn(
      'inline-flex items-center rounded-full font-medium transition-colors duration-150',
      'cursor-pointer select-none',
      variants[variant],
      sizes[size],
      className
    );

    return (
      <span className={classes} ref={ref} {...props}>
        {children}
      </span>
    );
  }
);

Chip.displayName = 'Chip';

export { Chip };
export type { ChipProps };