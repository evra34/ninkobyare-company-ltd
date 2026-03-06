import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

type IconBadgeProps = {
  icon: LucideIcon;
  className?: string;
  iconClassName?: string;
};

export function IconBadge({ icon: Icon, className, iconClassName }: IconBadgeProps) {
  return (
    <div
      className={cn(
        'icon-badge group inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/20 bg-gradient-to-br from-accent/20 via-accent/10 to-primary/5 shadow-sm transition-all duration-300',
        className
      )}
    >
      <Icon
        className={cn(
          'icon-badge-icon h-6 w-6 text-accent transition-transform duration-300 motion-safe:animate-[icon-float_4s_ease-in-out_infinite]',
          iconClassName
        )}
      />
    </div>
  );
}
