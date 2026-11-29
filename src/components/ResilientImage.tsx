import {useState} from 'react';
import {Flame} from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1f130d] via-[#120b08] to-[#090604] p-6 text-center"
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#D9AD55]/30 bg-[#D9AD55]/10 text-[#D9AD55]">
          <Flame className="h-5 w-5" />
        </div>
        <span className="font-serif text-sm font-semibold tracking-wide text-white/90">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
