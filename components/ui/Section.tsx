import React from 'react';
import { cn } from '@/lib/utils';

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  as?: 'section' | 'div' | 'article' | 'aside';
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
}

const Section = React.forwardRef<HTMLElement, SectionProps>(
  ({ className, as: Component = 'section', padding = 'lg', children, ...props }, ref) => {
    const paddings: Record<typeof padding, string> = {
      none: '',
      sm: 'py-8',
      md: 'py-12',
      lg: 'py-16',
      xl: 'py-24',
    };

    const classes = cn(
      'w-full',
      paddings[padding],
      className
    );

    return (
      <Component className={classes} ref={ref as React.Ref<HTMLDivElement>} {...props}>
        {children}
      </Component>
    );
  }
);

Section.displayName = 'Section';

export { Section };
export type { SectionProps };