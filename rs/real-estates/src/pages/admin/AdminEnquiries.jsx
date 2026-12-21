import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import PageHeader from '../../components/dashboard/PageHeader';
import DataTable from '../../components/dashboard/DataTable';
import Pagination from '../../components/common/Pagination';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import FormMessage from '../../components/common/FormMessage';
import useFetch from '../../hooks/useFetch';
import usePageTitle from '../../hooks/usePageTitle';
import { deleteEnquiry, getEnquiries, updateEnquiryStatus } from '../../api/adminApi';
import { getErrorMessage } from '../../api/client';
import { formatDate } from '../../utils/format';

const STATUSES = ['new', 'contacted', 'closed'];

export default function AdminEnquiries() {
  usePageTitle('Manage enquiries');
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState('');
  const [busyId, setBusyId] = useState(null);
  const [target, setTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [actionError, setActionError] = useState('');
  const { data, meta, loading, error, refetch } = useFetch((signal) => getEnquiries({ page, limit: 10, status }, signal), [page, status]);

  const changeStatus = async (id, next) => {
    setBusyId(id);
    setActionError('');
    try {
      await updateEnquiryStatus(id, next);
      refetch();
    } catch (err) {
      setActionError(getErrorMessage(err));
    } finally {
      setBusyId(null);
    }
  };

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await deleteEnquiry(target._id);
      setTarget(null);
      if (data?.length === 1 && page > 1) setPage(page - 1);
      else refetch();
    } catch (err) {
      setTarget(null);
      setActionError(getErrorMessage(err));
    } finally {
      setDeleting(false);
    }
  };

  const columns = [
    { header: 'Received', render: (e) => formatDate(e.createdAt) },
    { header: 'From', render: (e) => (<div><p className="font-medium">{e.name}</p><a href={`mailto:${e.email}`} className="text-sm text-link">{e.email}</a><p className="text-sm text-stone">{e.phone}</p></div>) },
    { header: 'About', render: (e) => e.property?.title ?? e.project?.name ?? e.subject ?? 'General' },
    { header: 'Message', render: (e) => <p className="max-w-xs text-stone">{e.message}</p> },
    {
      header: 'Status',
      render: (e) => (
        <select aria-label={`Status for enquiry from ${e.name}`} value={e.status} disabled={busyId === e._id} onChange={(ev) => changeStatus(e._id, ev.target.value)} className="border border-line bg-white px-2 py-1.5 text-sm">
          {STATUSES.map((s) => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
        </select>
      ),
    },
    { header: 'Actions', render: (e) => <button onClick={() => setTarget(e)} aria-label={`Delete enquiry from ${e.name}`} className="p-2 text-red-800 hover:text-red-600"><Trash2 className="h-4 w-4" /></button> },
  ];

  return (
    <>
      <PageHeader title="Enquiries" text="Property, project and contact messages." />
      <div className="mb-6 max-w-xs">
        <label htmlFor="enq-status" className="mb-1.5 block text-sm font-medium">Filter by status</label>
        <select id="enq-status" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} className="field-input">
          <option value="">All</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
        </select>
      </div>
      <div className="mb-4"><FormMessage>{actionError}</FormMessage></div>
      <DataTable caption="Enquiries" columns={columns} rows={data} loading={loading} error={error} onRetry={refetch} emptyTitle="No enquiries" emptyText={status ? 'No enquiries have this status.' : 'New messages will appear here.'} />
      {!loading && !error && <Pagination page={page} totalPages={meta?.totalPages ?? 1} onChange={setPage} />}
      <ConfirmDialog open={Boolean(target)} title="Delete this enquiry?" message="This cannot be undone." loading={deleting} onConfirm={confirmDelete} onCancel={() => setTarget(null)} />
    </>
  );
}
