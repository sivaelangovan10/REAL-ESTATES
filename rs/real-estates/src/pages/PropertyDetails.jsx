
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  BedDouble,
  Bath,
  Bookmark,
  Calendar,
  Car,
  Check,
  Maximize2,
  MapPin,
} from 'lucide-react';

import Gallery from '../components/property/Gallery';
import EnquiryForm from '../components/property/EnquiryForm';
import VisitModal from '../components/property/VisitModal';
import PropertyGrid from '../components/property/PropertyGrid';
import PropertyLocationMap from '../components/property/PropertyLocationMap';

import Button from '../components/common/Button';
import Skeleton from '../components/common/Skeleton';
import StatusBadge from '../components/common/StatusBadge';
import { EmptyState, ErrorState } from '../components/common/StateViews';

import useFetch from '../hooks/useFetch';
import usePageTitle from '../hooks/usePageTitle';

import { getProperties, getProperty } from '../api/propertyApi';
import { saveProperty, unsaveProperty } from '../api/userApi';
import { useAuth } from '../context/AuthContext';
import {
  formatNumber,
  formatPrice,
  locationLabel,
  titleCase,
} from '../utils/format';

function SaveButton({ property }) {
  const { isAuthenticated } = useAuth();
  const [saved, setSaved] = useState(Boolean(property.isSaved));
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  const toggle = async () => {
    if (!isAuthenticated) {
      setMessage('Sign in to save properties.');
      return;
    }

    setBusy(true);
    setMessage('');

    try {
      if (saved) {
        await unsaveProperty(property._id);
      } else {
        await saveProperty(property._id);
      }

      setSaved(!saved);
    } catch {
      setMessage('We could not update your saved properties. Try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <Button
        variant="outline"
        onClick={toggle}
        loading={busy}
        aria-pressed={saved}
        className="w-full"
      >
        <Bookmark
          className={`h-4 w-4 ${saved ? 'fill-gold text-gold' : ''}`}
          aria-hidden="true"
        />
        {saved ? 'Saved' : 'Save property'}
      </Button>

      {message && (
        <p role="status" className="mt-2 text-sm text-stone">
          {message}
        </p>
      )}
    </div>
  );
}

function SimilarProperties({ property }) {
  const { data, loading, error, refetch } = useFetch(
    (signal) =>
      getProperties(
        {
          propertyType: property.propertyType,
          location: property.location?.city,
          exclude: property._id,
          limit: 3,
        },
        signal,
      ),
    [property._id],
  );

  if (!loading && !error && (!data || data.length === 0)) {
    return null;
  }

  return (
    <section
      aria-labelledby="similar-title"
      className="border-t border-line py-20"
    >
      <div className="container-x">
        <h2
          id="similar-title"
          className="mb-10 text-4xl md:text-5xl"
        >
          Similar properties
        </h2>

        <PropertyGrid
          properties={data}
          loading={loading}
          error={error}
          onRetry={refetch}
          skeletonCount={3}
        />
      </div>
    </section>
  );
}

function DetailsSkeleton() {
  return (
    <div
      className="container-x py-10"
      role="status"
      aria-label="Loading property"
    >
      <Skeleton className="h-12 w-2/3" />
      <Skeleton className="mt-4 h-6 w-1/3" />
      <Skeleton className="mt-10 h-[28rem] w-full" />
    </div>
  );
}

export default function PropertyDetails() {
  const { slug } = useParams();

  const {
    data: property,
    loading,
    error,
    status,
    refetch,
  } = useFetch(
    (signal) => getProperty(slug, signal),
    [slug],
  );

  const [visitOpen, setVisitOpen] = useState(false);

  usePageTitle(property?.title ?? 'Property');

  if (loading) {
    return <DetailsSkeleton />;
  }

  if (status === 404) {
    return (
      <div className="container-x py-20">
        <EmptyState
          title="This property is no longer listed"
          text="It may have been sold or removed."
          action={
            <Button as={Link} to="/properties">
              Browse properties
            </Button>
          }
        />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container-x py-20">
        <ErrorState message={error} onRetry={refetch} />
      </div>
    );
  }

  if (!property) {
    return null;
  }

  const stats = [
    {
      icon: BedDouble,
      label: 'Bedrooms',
      value: property.bedrooms,
    },
    {
      icon: Bath,
      label: 'Bathrooms',
      value: property.bathrooms,
    },
    {
      icon: Maximize2,
      label: 'Area',
      value: property.areaSqft
        ? `${formatNumber(property.areaSqft)} sq ft`
        : null,
    },
    {
      icon: Car,
      label: 'Parking',
      value: property.parking,
    },
    {
      icon: Calendar,
      label: 'Year built',
      value: property.yearBuilt,
    },
  ].filter(
    (stat) =>
      stat.value !== null &&
      stat.value !== undefined &&
      stat.value !== '',
  );

  const paragraphs = (property.description ?? '')
    .split(/\n+/)
    .filter(Boolean);

  return (
    <article>
      {/* Property header and gallery */}
      <div className="container-x pt-8">
        <Link
          to="/properties"
          className="inline-flex items-center gap-2 text-sm text-stone hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All properties
        </Link>

        <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <StatusBadge value={property.status} />

              <span className="text-sm text-stone">
                {titleCase(property.propertyType ?? '')}{' '}
                {property.listingType === 'rent'
                  ? 'for rent'
                  : 'for sale'}
              </span>
            </div>

            <h1 className="mt-3 text-4xl leading-tight md:text-6xl">
              {property.title}
            </h1>

            <p className="mt-3 flex items-center gap-2 text-lg text-stone">
              <MapPin
                className="h-4 w-4 text-gold-deep"
                aria-hidden="true"
              />
              {locationLabel(property.location)}
            </p>
          </div>

          <p className="font-display text-4xl text-gold-deep md:text-5xl">
            {formatPrice(property.price, property.currency)}

            {property.listingType === 'rent' && (
              <span className="font-sans text-base text-stone">
                {' '}per year
              </span>
            )}
          </p>
        </div>

        <div className="mt-8">
          <Gallery
            images={property.images}
            title={property.title}
          />
        </div>
      </div>

      {/* Main property information */}
      <div className="container-x grid gap-16 py-16 lg:grid-cols-[1fr_24rem] xl:grid-cols-[1fr_26rem]">
        <div className="space-y-16">

          {/* Property statistics */}
          {stats.length > 0 && (
            <dl className="grid grid-cols-2 gap-y-8 border-y border-line py-8 sm:grid-cols-3 lg:grid-cols-5">
              {stats.map(({ icon: Icon, label, value }) => (
                <div key={label}>
                  <dt className="flex items-center gap-2 text-sm text-stone">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {label}
                  </dt>

                  <dd className="mt-1 font-display text-2xl">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {/* About property */}
          <section aria-labelledby="about-title">
            <h2
              id="about-title"
              className="text-3xl md:text-4xl"
            >
              About this property
            </h2>

            <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-stone">
              {paragraphs.length > 0 ? (
                paragraphs.map((text, i) => (
                  <p key={i}>{text}</p>
                ))
              ) : (
                <p>A full description is available on request.</p>
              )}
            </div>
          </section>

          {/* Specifications */}
          {property.specifications?.length > 0 && (
            <section aria-labelledby="specs-title">
              <h2
                id="specs-title"
                className="text-3xl md:text-4xl"
              >
                Specifications
              </h2>

              <dl className="mt-6 divide-y divide-line border-y border-line">
                {property.specifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-2 gap-4 py-4"
                  >
                    <dt className="text-stone">{spec.label}</dt>
                    <dd className="font-medium">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {/* Amenities */}
          {property.amenities?.length > 0 && (
            <section aria-labelledby="amenities-title">
              <h2
                id="amenities-title"
                className="text-3xl md:text-4xl"
              >
                Amenities
              </h2>

              <ul className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {property.amenities.map((amenity) => (
                  <li
                    key={amenity}
                    className="flex items-center gap-3"
                  >
                    <Check
                      className="h-4 w-4 shrink-0 text-gold-deep"
                      aria-hidden="true"
                    />
                    {amenity}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Interactive property location map */}
          <section aria-labelledby="location-title">
            <h2
              id="location-title"
              className="text-3xl md:text-4xl"
            >
              Property Location
            </h2>

            <p className="mt-4 text-stone">
              {[
                property.location?.address,
                locationLabel(property.location),
                property.location?.country,
              ]
                .filter(Boolean)
                .join(', ')}
            </p>

            <PropertyLocationMap property={property} />
          </section>
        </div>

        {/* Enquiry and booking sidebar */}
        <aside
          aria-label="Enquire about this property"
          className="lg:sticky lg:top-28 lg:self-start"
        >
          <div className="border border-line bg-white p-6 md:p-8">
            <h2 className="text-3xl">Enquire</h2>

            <p className="mb-6 mt-2 text-stone">
              Ask a question or request the floor plan.
            </p>

            <EnquiryForm
              propertyId={property._id}
              subjectLabel={property.title}
            />

            <div className="mt-6 space-y-3 border-t border-line pt-6">
              <Button
                variant="gold"
                className="w-full"
                onClick={() => setVisitOpen(true)}
              >
                Schedule a visit
              </Button>

              <SaveButton property={property} />
            </div>
          </div>
        </aside>
      </div>

      {/* Similar properties */}
      <SimilarProperties property={property} />

      {/* Visit booking modal */}
      <VisitModal
        open={visitOpen}
        onClose={() => setVisitOpen(false)}
        property={property}
      />
    </article>
  );
}
