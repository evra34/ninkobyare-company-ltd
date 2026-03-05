import { Coffee } from 'lucide-react';

export function Logo({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Coffee className="h-8 w-8 text-accent" />
      <span className="font-heading text-2xl font-bold tracking-tight text-primary">
        Ninkobyare
      </span>
    </div>
  );
}
