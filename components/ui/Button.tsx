import React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'link';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, asChild = false, ...props }, ref) => {
    const baseClasses = [
      'inline-flex items-center justify-center',
      'font-medium transition-all duration-150',
      'focus:outline-none focus:ring-2 focus:ring-offset-2',
      'disabled:opacity-50 disabled:cursor-not-allowed',
      'motion-safe:transition-all',
    ];

    const variants: Record<typeof variant, string[]> = {
      primary: [
        'bg-persimmon text-white',
        'hover:bg-brick',
        'focus:ring-persimmon',
        'active:bg-oxide',
      ],
      secondary: [
        'bg-sand text-dark-umber border border-sand',
        'hover:bg-oxide hover:text-white hover:border-oxide',
        'focus:ring-sand',
      ],
      ghost: [
        'text-dark-umber border border-transparent',
        'hover:bg-gray-50 hover:border-gray-200',
        'focus:ring-dark-umber',
      ],
      link: [
        'text-persimmon underline-offset-4',
        'hover:underline hover:text-brick',
        'focus:ring-persimmon',
      ],
    };

    const sizes: Record<typeof size, string> = {
      sm: 'text-sm px-3 py-1.5 rounded-lg',
      md: 'text-base px-4 py-2 rounded-xl',
      lg: 'text-lg px-6 py-3 rounded-2xl',
    };

    const classes = cn(
      baseClasses,
      variants[variant],
      sizes[size],
      className
    );

    if (asChild) {
      return React.cloneElement(children as React.ReactElement, {
        className: classes,
        ref,
        ...props,
      });
    }

    return (
      <button className={classes} ref={ref} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export { Button };
export type { ButtonProps };