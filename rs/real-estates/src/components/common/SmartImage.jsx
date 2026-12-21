import { useState } from 'react';
import { ImageOff } from 'lucide-react';

/** Lazy image with a neutral fallback when the URL is missing or fails to load. */
export default function SmartImage({ src, alt = '', className = '', ...rest }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div role="img" aria-label={alt || 'Image unavailable'} className={`grid place-items-center bg-sand text-gold-deep ${className}`}>
        <ImageOff className="h-6 w-6" aria-hidden="true" />
      </div>
    );
  }

  return <img src={src} alt={alt} loading="lazy" decoding="async" onError={() => setFailed(true)} className={className} {...rest} />;
}
