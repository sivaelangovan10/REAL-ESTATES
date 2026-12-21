import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import PageHeader from '../../components/dashboard/PageHeader';
import DataTable from '../../components/dashboard/DataTable';
import Pagination from '../../components/common/Pagination';
import StatusBadge from '../../components/common/StatusBadge';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import FormMessage from '../../components/common/FormMessage';
import Button from '../../components/common/Button';
import SmartImage from '../../components/common/SmartImage';
import useFetch from '../../hooks/useFetch';
import usePageTitle from '../../hooks/usePageTitle';
import { deleteProject, getProjects } from '../../api/projectApi';
import { getErrorMessage } from '../../api/client';
import { formatDate, locationLabel } from '../../utils/format';

export default function AdminProjects() {
  usePageTitle('Manage projects');
  const [page, setPage] = useState(1);
  const [target, setTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [actionError, setActionError] = useState('');
  const { data, meta, loading, error, refetch } = useFetch((signal) => getProjects({ page, limit: 10 }, signal), [page]);

  const confirmDelete = async () => {
    setDeleting(true);
    setActionError('');
    try {
      await deleteProject(target._id);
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
    {
      header: 'Project',
      render: (p) => (
        <div className="flex items-center gap-3">
          <SmartImage src={p.heroImage} alt="" className="h-12 w-16 shrink-0 object-cover" />
          <div><p className="font-medium">{p.name}</p><p className="text-sm text-stone">{locationLabel(p.location)}</p></div>
        </div>
      ),
    },
    { header: 'Status', render: (p) => <StatusBadge value={p.status} /> },
    { header: 'Handover', render: (p) => (p.completionDate ? formatDate(p.completionDate, { month: 'short', year: 'numeric' }) : '-') },
    {
      header: 'Actions',
      render: (p) => (
        <div className="flex items-center gap-1">
          <Link to={`/admin/projects/${p._id}/edit`} aria-label={`Edit ${p.name}`} className="p-2 hover:text-gold-deep"><Pencil className="h-4 w-4" /></Link>
          <button onClick={() => setTarget(p)} aria-label={`Delete ${p.name}`} className="p-2 text-red-800 hover:text-red-600"><Trash2 className="h-4 w-4" /></button>
        </div>
      ),
    },
  ];

  return (
    <>
      <PageHeader title="Projects" text="Manage ongoing, upcoming and completed developments." action={<Button as={Link} to="/admin/projects/new"><Plus className="h-4 w-4" aria-hidden="true" /> Add project</Button>} />
      <div className="mb-4"><FormMessage>{actionError}</FormMessage></div>
      <DataTable caption="Projects" columns={columns} rows={data} loading={loading} error={error} onRetry={refetch} emptyTitle="No projects yet" emptyText="Add a development to show it on the website." />
      {!loading && !error && <Pagination page={page} totalPages={meta?.totalPages ?? 1} onChange={setPage} />}
      <ConfirmDialog open={Boolean(target)} title="Delete this project?" message={target ? `"${target.name}" will be permanently removed.` : ''} loading={deleting} onConfirm={confirmDelete} onCancel={() => setTarget(null)} />
    </>
  );
}
