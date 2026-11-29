interface BrandLogoProps {
  className?: string;
  variant?: 'emblem' | 'full';
  alt?: string;
  priority?: boolean;
}

/**
 * Official Shiv Shakti Bricks & Blocks logo component.
 * Renders the authentic high-resolution shield emblem or full company logo.
 */
export function BrandLogoMark({
  className = 'h-9 w-9',
  variant = 'emblem',
  alt = 'શિવશક્તિ બ્રિક્સ & બ્લોક લોગો',
  priority = true,
}: BrandLogoProps) {
  const imgSrc = variant === 'full' ? '/logo-transparent.png' : '/logo-emblem.png';

  return (
    <img
      src={imgSrc}
      alt={alt}
      width={variant === 'full' ? 512 : 128}
      height={variant === 'full' ? 512 : 128}
      className={`shrink-0 object-contain drop-shadow-sm transition-transform duration-200 select-none ${className}`}
      loading={priority ? 'eager' : 'lazy'}
      decoding='async'
    />
  );
}

export function BrandLogoFull({
  className = 'h-16 w-auto',
  alt = 'Shiv Shakti Bricks & Blocks Official Logo',
}: {
  className?: string;
  alt?: string;
}) {
  return (
    <img
      src='/logo-transparent.png'
      alt={alt}
      width={512}
      height={512}
      className={`object-contain select-none ${className}`}
      loading='eager'
      decoding='async'
    />
  );
}
