import { BRAND_ASSETS } from '../data/portalData';

interface BrandMarkProps {
  name: '2getus' | '2getSIM' | '2getsim' | '2gether' | '2getU';
  className?: string;
  inverted?: boolean;
}

export function BrandMark({ name, className = '', inverted = false }: BrandMarkProps) {
  const rest = name.slice(1);
  return (
    <span className={`font-display inline-flex items-baseline font-extrabold tracking-tight ${className}`}>
      <span className="text-[#DC2626]">2</span>
      <span className={inverted ? 'text-white' : 'text-[#09090B]'}>{rest}</span>
    </span>
  );
}

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function BrandLogo({ size = 'md', className = '' }: BrandLogoProps) {
  const sizeClass =
    size === 'sm' ? 'h-7 w-7' : size === 'lg' ? 'h-12 w-12' : 'h-9 w-9';

  return (
    <img
      src={BRAND_ASSETS.logo}
      alt="Logo 2getus"
      referrerPolicy="no-referrer"
      className={`${sizeClass} shrink-0 rounded-[4px] object-cover ${className}`}
    />
  );
}
