import type { HTMLAttributes } from 'react';
import { cn } from '../utils';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'outline' | 'success' | 'warning' | 'destructive';
}

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-[var(--radius-sm)] px-2.5 py-0.5 text-xs font-semibold',
        {
          'bg-[var(--color-bg-inverse)] text-[var(--color-text-inverse)]': variant === 'default',
          'border border-[var(--color-border)]': variant === 'outline',
          'bg-[var(--color-success-subtle)] text-[var(--color-success)]': variant === 'success',
          'bg-[var(--color-warning-subtle)] text-[var(--color-warning)]': variant === 'warning',
          'bg-[var(--color-destructive-subtle)] text-[var(--color-destructive)]':
            variant === 'destructive',
        },
        className,
      )}
      {...props}
    />
  );
}
