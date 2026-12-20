import type { ImgHTMLAttributes } from 'react';

type CountryFlagMapProps = {
  countryCode: string;
  countryName: string;
  imageUrl: string | null;
  className?: string;
} & Pick<ImgHTMLAttributes<HTMLImageElement>, 'loading'>;

export function CountryFlagMap({ countryCode, countryName, imageUrl, className, loading = 'lazy' }: CountryFlagMapProps) {
  if (!imageUrl) {
    return <span role="img" aria-label={`Flag map unavailable for ${countryName}`} className={`inline-flex items-center justify-center border border-[#e5e1d8] bg-[#f1efe8] font-serif text-[10px] font-semibold text-[#7b7568] ${className ?? ''}`}>{countryCode}</span>;
  }

  return <img
    src={imageUrl}
    alt={`Flag map of ${countryName}`}
    loading={loading}
    decoding="async"
    className={className}
  />;
}
