import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BedDouble, Bath, Heart, MapPin, Maximize2 } from 'lucide-react';
import SmartImage from '../common/SmartImage';
import { useAuth } from '../../context/AuthContext';
import { useWishlist } from '../../context/WishlistContext';
import { formatNumber, formatPrice, locationLabel, titleCase } from '../../utils/format';

export default function PropertyCard({ property, variant = 'default' }) {
  const { isAuthenticated } = useAuth();
  const { ids, toggle } = useWishlist();
  const navigate = useNavigate();
  const location = useLocation();

  const isFeature = variant === 'feature';
  const wished = ids.has(property._id);
  const image = property.images?.[0];
  const href = `/properties/${property.slug ?? property._id}`;

  const handleWishlist = async () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: location } });
      return;
    }
    try {
      await toggle(property);
    } catch {
      // The optimistic update is rolled back by the context.
    }
  };

  return (
    <article className="group relative flex h-full flex-col">
      <Link to={href} className="flex h-full flex-col">
        <div className={`relative overflow-hidden bg-sand ${isFeature ? 'min-h-[24rem] flex-1' : 'aspect-[4/3]'}`}>
          <SmartImage
            src={image?.url}
            alt={image?.alt || property.title}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {property.listingType && (
            <span className="absolute left-0 top-5 bg-ivory px-3 py-1.5 text-sm font-medium">
              {property.listingType === 'rent' ? 'For rent' : 'For sale'}
            </span>
          )}
        </div>

        <div className="pt-5">
          <p className="flex items-center gap-1.5 text-sm text-stone">
            <MapPin className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
            {locationLabel(property.location) || 'Location on request'}
          </p>
          <h3 className={`mt-2 leading-snug ${isFeature ? 'text-3xl md:text-4xl' : 'text-2xl'}`}>{property.title}</h3>
          <p className="mt-2 text-lg font-medium text-gold-deep">
            {formatPrice(property.price, property.currency)}
            {property.listingType === 'rent' && <span className="text-sm font-normal text-stone"> per year</span>}
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 border-t border-line pt-4 text-sm text-stone">
            {property.propertyType && <li>{titleCase(property.propertyType)}</li>}
            {property.bedrooms !== undefined && (
              <li className="flex items-center gap-1.5">
                <BedDouble className="h-4 w-4" aria-hidden="true" />
                {property.bedrooms} <span className="sr-only">bedrooms</span>
              </li>
            )}
            {property.bathrooms !== undefined && (
              <li className="flex items-center gap-1.5">
                <Bath className="h-4 w-4" aria-hidden="true" />
                {property.bathrooms} <span className="sr-only">bathrooms</span>
              </li>
            )}
            {property.areaSqft ? (
              <li className="flex items-center gap-1.5">
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
                {formatNumber(property.areaSqft)} sq ft
              </li>
            ) : null}
          </ul>
        </div>
      </Link>

      <button
        onClick={handleWishlist}
        aria-pressed={wished}
        aria-label={wished ? `Remove ${property.title} from wishlist` : `Add ${property.title} to wishlist`}
        className="absolute right-4 top-4 grid h-11 w-11 place-items-center bg-ivory/95 transition-colors hover:bg-white"
      >
        <Heart className={`h-5 w-5 ${wished ? 'fill-gold text-gold' : 'text-ink'}`} />
      </button>
    </article>
  );
}
