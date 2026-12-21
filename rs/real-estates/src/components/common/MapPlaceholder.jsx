import { MapPin } from 'lucide-react';

/** Swap this for Google Maps, Mapbox or Leaflet when you are ready. */
export default function MapPlaceholder({ label, className = '' }) {
  return (
    <div
      role="img"
      aria-label={`Map placeholder${label ? `: ${label}` : ''}`}
      className={`relative grid min-h-[16rem] place-items-center overflow-hidden border border-line bg-sand ${className}`}
      style={{
        backgroundImage:
          'linear-gradient(rgba(125,100,48,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(125,100,48,0.12) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
      }}
    >
      <div className="text-center">
        <MapPin className="mx-auto h-8 w-8 text-gold-deep" aria-hidden="true" />
        {label && <p className="mt-3 font-display text-xl">{label}</p>}
        <p className="mt-1 text-sm text-stone">Map integration placeholder</p>
      </div>
    </div>
  );
}
