import PropertyCard from './PropertyCard';
import { CardGridSkeleton } from '../common/Skeleton';
import { EmptyState, ErrorState } from '../common/StateViews';

/** Renders loading, error, empty and loaded states for any list of properties. */
export default function PropertyGrid({ properties, loading, error, onRetry, emptyTitle = 'No properties found', emptyText, emptyAction, columns = 'sm:grid-cols-2 lg:grid-cols-3', skeletonCount = 6 }) {
  if (loading) return <CardGridSkeleton count={skeletonCount} className={`grid gap-x-8 gap-y-12 ${columns}`} />;
  if (error) return <ErrorState message={error} onRetry={onRetry} />;
  if (!properties || properties.length === 0) return <EmptyState title={emptyTitle} text={emptyText} action={emptyAction} />;

  return (
    <ul className={`grid gap-x-8 gap-y-12 ${columns}`}>
      {properties.map((property) => (
        <li key={property._id}>
          <PropertyCard property={property} />
        </li>
      ))}
    </ul>
  );
}
