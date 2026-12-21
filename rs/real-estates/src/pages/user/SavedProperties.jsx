import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/dashboard/PageHeader';
import PropertyGrid from '../../components/property/PropertyGrid';
import PropertyCard from '../../components/property/PropertyCard';
import Pagination from '../../components/common/Pagination';
import Button from '../../components/common/Button';
import FormMessage from '../../components/common/FormMessage';
import { CardGridSkeleton } from '../../components/common/Skeleton';
import { EmptyState } from '../../components/common/StateViews';
import useFetch from '../../hooks/useFetch';
import usePageTitle from '../../hooks/usePageTitle';
import { getSaved, unsaveProperty } from '../../api/userApi';
import { useWishlist } from '../../context/WishlistContext';
import { getErrorMessage } from '../../api/client';

function Wishlist() {
  const { items, loading } = useWishlist();
  if (loading) return <CardGridSkeleton count={4} className="grid gap-x-8 gap-y-12 sm:grid-cols-2" />;
  if (items.length === 0) {
    return (
      <EmptyState
        title="Your wishlist is empty"
        text="Tap the heart on any property to keep it here."
        action={<Button as={Link} to="/properties">Browse properties</Button>}
      />
    );
  }
  return (
    <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2">
      {items.map((property) => (
        <li key={property._id}><PropertyCard property={property} /></li>
      ))}
    </ul>
  );
}

function Saved() {
  const [page, setPage] = useState(1);
  const [error, setError] = useState('');
  const [busyId, setBusyId] = useState(null);
  const { data, meta, loading, error: loadError, refetch } = useFetch((signal) => getSaved({ page, limit: 6 }, signal), [page]);

  const remove = async (id) => {
    setBusyId(id);
    setError('');
    try {
      await unsaveProperty(id);
      if (data?.length === 1 && page > 1) setPage(page - 1);
      else refetch();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusyId(null);
    }
  };

  return (
    <>
      <FormMessage>{error}</FormMessage>
      {loading || loadError || !data?.length ? (
        <PropertyGrid
          properties={data}
          loading={loading}
          error={loadError}
          onRetry={refetch}
          columns="sm:grid-cols-2"
          emptyTitle="No saved properties"
          emptyText="Use Save property on a listing to keep it here."
          emptyAction={<Button as={Link} to="/properties">Browse properties</Button>}
          skeletonCount={4}
        />
      ) : (
        <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2">
          {data.map((property) => (
            <li key={property._id}>
              <PropertyCard property={property} />
              <Button variant="ghost" size="sm" className="mt-3 !px-0 text-stone" loading={busyId === property._id} onClick={() => remove(property._id)}>
                Remove from saved
              </Button>
            </li>
          ))}
        </ul>
      )}
      {!loading && !loadError && <Pagination page={page} totalPages={meta?.totalPages ?? 1} onChange={setPage} />}
    </>
  );
}

export default function SavedProperties({ kind }) {
  const isWishlist = kind === 'wishlist';
  usePageTitle(isWishlist ? 'Wishlist' : 'Saved properties');
  return (
    <>
      <PageHeader
        title={isWishlist ? 'Wishlist' : 'Saved properties'}
        text={isWishlist ? 'Homes you have marked with a heart.' : 'Properties you saved to review later.'}
      />
      {isWishlist ? <Wishlist /> : <Saved />}
    </>
  );
}
