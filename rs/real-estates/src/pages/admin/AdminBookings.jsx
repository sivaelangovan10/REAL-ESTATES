import { useState } from 'react';
import PageHeader from '../../components/dashboard/PageHeader';
import DataTable from '../../components/dashboard/DataTable';
import Pagination from '../../components/common/Pagination';
import FormMessage from '../../components/common/FormMessage';
import useFetch from '../../hooks/useFetch';
import usePageTitle from '../../hooks/usePageTitle';
import { getBookings, updateBookingStatus } from '../../api/adminApi';
import { getErrorMessage } from '../../api/client';
import { formatDate } from '../../utils/format';

const STATUSES = ['pending', 'confirmed', 'completed', 'cancelled'];
const label = (s) => s.charAt(0).toUpperCase() + s.slice(1);

export default function AdminBookings() {
  usePageTitle('Manage bookings');
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState('');
  const [busyId, setBusyId] = useState(null);
  const [actionError, setActionError] = useState('');
  const { data, meta, loading, error, refetch } = useFetch((signal) => getBookings({ page, limit: 10, status }, signal), [page, status]);

  const changeStatus = async (id, next) => {
    setBusyId(id);
    setActionError('');
    try {
      await updateBookingStatus(id, next);
      refetch();
    } catch (err) {
      setActionError(getErrorMessage(err));
    } finally {
      setBusyId(null);
    }
  };

  const columns = [
    { header: 'Property', render: (b) => <span className="font-medium">{b.property?.title ?? 'Property removed'}</span> },
    { header: 'Visitor', render: (b) => (<div><p>{b.user?.name ?? b.name}</p><p className="text-sm text-stone">{b.user?.email ?? b.email}</p><p className="text-sm text-stone">{b.phone}</p></div>) },
    { header: 'When', render: (b) => `${formatDate(b.date)} at ${b.timeSlot}` },
    { header: 'Notes', render: (b) => <p className="max-w-[14rem] text-stone">{b.notes || '-'}</p> },
    {
      header: 'Status',
      render: (b) => (
        <select aria-label={`Status for booking at ${b.property?.title ?? 'property'}`} value={b.status} disabled={busyId === b._id} onChange={(e) => changeStatus(b._id, e.target.value)} className="border border-line bg-white px-2 py-1.5 text-sm">
          {STATUSES.map((s) => <option key={s} value={s}>{label(s)}</option>)}
        </select>
      ),
    },
  ];

  return (
    <>
      <PageHeader title="Bookings" text="Property visit requests." />
      <div className="mb-6 max-w-xs">
        <label htmlFor="book-status" className="mb-1.5 block text-sm font-medium">Filter by status</label>
        <select id="book-status" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} className="field-input">
          <option value="">All</option>
          {STATUSES.map((s) => <option key={s} value={s}>{label(s)}</option>)}
        </select>
      </div>
      <div className="mb-4"><FormMessage>{actionError}</FormMessage></div>
      <DataTable caption="Bookings" columns={columns} rows={data} loading={loading} error={error} onRetry={refetch} emptyTitle="No bookings" emptyText={status ? 'No bookings have this status.' : 'Visit requests will appear here.'} />
      {!loading && !error && <Pagination page={page} totalPages={meta?.totalPages ?? 1} onChange={setPage} />}
    </>
  );
}
