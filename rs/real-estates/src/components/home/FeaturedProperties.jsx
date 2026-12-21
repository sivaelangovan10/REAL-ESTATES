import PropertyCard from '../property/PropertyCard';
import SectionHeading from '../common/SectionHeading';
import { CardGridSkeleton } from '../common/Skeleton';
import { EmptyState, ErrorState } from '../common/StateViews';
import useFetch from '../../hooks/useFetch';
import { getProperties } from '../../api/propertyApi';

export default function FeaturedProperties() {
  const { data, loading, error, refetch } = useFetch((signal) => getProperties({ featured: true, limit: 6, sort: 'newest' }, signal), []);

  return (
    <section aria-labelledby="featured-title" className="section-y">
      <div className="container-x">
        <SectionHeading
          title={<span id="featured-title">Featured properties</span>}
          text="A short list of homes our advisors would show you first."
          linkTo="/properties"
          linkLabel="See all properties"
        />

        {loading && <CardGridSkeleton count={6} />}
        {!loading && error && <ErrorState message={error} onRetry={refetch} />}
        {!loading && !error && (!data || data.length === 0) && (
          <EmptyState title="No featured properties yet" text="New homes are added regularly. Browse every listing in the meantime." />
        )}
        {!loading && !error && data?.length > 0 && (
          <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {data.map((property, index) => (
              <li key={property._id} className={index === 0 ? 'sm:col-span-2 lg:row-span-2' : ''}>
                <PropertyCard property={property} variant={index === 0 ? 'feature' : 'default'} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
