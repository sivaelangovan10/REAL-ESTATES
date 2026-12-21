export default function Skeleton({ className = '' }) {
  return <div aria-hidden="true" className={`animate-pulse bg-sand ${className}`} />;
}

export function CardSkeleton() {
  return (
    <div aria-hidden="true">
      <Skeleton className="aspect-[4/3] w-full" />
      <Skeleton className="mt-5 h-4 w-1/3" />
      <Skeleton className="mt-3 h-6 w-4/5" />
      <Skeleton className="mt-3 h-5 w-1/2" />
    </div>
  );
}

export function CardGridSkeleton({ count = 6, className = 'grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3' }) {
  return (
    <div className={className} role="status" aria-label="Loading">
      {Array.from({ length: count }).map((_, index) => (
        <CardSkeleton key={index} />
      ))}
    </div>
  );
}
