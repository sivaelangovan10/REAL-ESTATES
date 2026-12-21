import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/dashboard/PageHeader';
import DataTable from '../../components/dashboard/DataTable';
import Pagination from '../../components/common/Pagination';
import StatusBadge from '../../components/common/StatusBadge';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import FormMessage from '../../components/common/FormMessage';
import Button from '../../components/common/Button';
import useFetch from '../../hooks/useFetch';
import usePageTitle from '../../hooks/usePageTitle';
import { getMyBookings, cancelBooking } from '../../api/bookingApi';
import { getErrorMessage } from '../../api/client';
import { formatDate } from '../../utils/format';

export default function MyVisits() {
  usePageTitle('Scheduled visits');
  const [page, setPage] = useState(1);
  const [target, setTarget] = useState(null);
  const [cancelling, setCancelling] = useState(false);
  const [actionError, setActionError] = useState('');
  const { data, meta, loading, error, refetch } = useFetch((signal) => getMyBookings({ page, limit: 10 }, signal), [page]);

  const confirmCancel = async () => {
    setCancelling(true);
    setActionError('');
    try {
      await cancelBooking(target._id);
      setTarget(null);
      refetch();
    } catch (err) {
      setTarget(null);
      setActionError(getErrorMessage(err));
    } finally {
      setCancelling(false);
    }
  };

  const columns = [
    {
      header: 'Property',
      render: (b) => (b.property ? <Link className="text-link" to={`/properties/${b.property.slug ?? b.property._id}`}>{b.property.title}</Link> : 'Property removed'),
    },
    { header: 'Date', render: (b) => formatDate(b.date) },
    { header: 'Time', render: (b) => b.timeSlot },
    { header: 'Status', render: (b) => <StatusBadge value={b.status} /> },
    {
      header: 'Actions',
      render: (b) =>
        ['pending', 'confirmed'].includes(b.status) ? (
          <Button variant="ghost" size="sm" className="!px-0 text-red-800" onClick={() => setTarget(b)}>Cancel visit</Button>
        ) : null,
    },
  ];

  return (
    <>
      <PageHeader title="Scheduled visits" text="Viewings you have requested." />
      <div className="mb-4"><FormMessage>{actionError}</FormMessage></div>
      <DataTable
        caption="Scheduled visits"
        columns={columns}
        rows={data}
        loading={loading}
        error={error}
        onRetry={refetch}
        emptyTitle="No visits scheduled"
        emptyText="Open any property and choose Schedule a visit."
        emptyAction={<Button as={Link} to="/properties">Browse properties</Button>}
      />
      {!loading && !error && <Pagination page={page} totalPages={meta?.totalPages ?? 1} onChange={setPage} />}
      <ConfirmDialog
        open={Boolean(target)}
        title="Cancel this visit?"
        message={target ? `Your visit to ${target.property?.title ?? 'this property'} on ${formatDate(target.date)} at ${target.timeSlot} will be cancelled.` : ''}
        confirmLabel="Cancel visit"
        loading={cancelling}
        onConfirm={confirmCancel}
        onCancel={() => setTarget(null)}
      />
    </>
  );
}
