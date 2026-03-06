import logoImage from '@/assets/ninkorabye-logo.png';

export function Logo({ className = '' }: { className?: string }) {
  return (
    <div className={className}>
      <img
        src={logoImage}
        alt="Ninkobyare Company logo"
        className="h-11 w-auto max-w-[180px] object-contain"
      />
    </div>
  );
}
