import React from 'react';
import { cn } from './utils';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverEffect?: boolean;
  variant?: 'default' | 'elevated' | 'subtle';
}

const cardVariantClasses: Record<NonNullable<CardProps['variant']>, string> = {
  default: 'bg-surface/95 lg:bg-surface/90 lg:backdrop-blur-md border-border',
  elevated: 'bg-surface border-border shadow-md',
  subtle: 'bg-bg-subtle/85 border-border',
};

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, hoverEffect = true, variant = 'default', children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'rounded-2xl border text-text p-6 transition-all duration-200 relative overflow-hidden',
          'shadow-[inset_0_1px_0_0_rgb(var(--text-rgb)/0.04),var(--shadow-sm)]',
          cardVariantClasses[variant],
          hoverEffect &&
            'hover:border-primary/45 hover:-translate-y-0.5 hover:shadow-[inset_0_1px_0_0_rgb(var(--text-rgb)/0.06),var(--shadow-md)]',
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';
