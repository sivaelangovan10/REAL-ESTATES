import { useState } from 'react';
import { Search, Trash2 } from 'lucide-react';
import PageHeader from '../../components/dashboard/PageHeader';
import DataTable from '../../components/dashboard/DataTable';
import Pagination from '../../components/common/Pagination';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import FormMessage from '../../components/common/FormMessage';
import useFetch from '../../hooks/useFetch';
import useDebounce from '../../hooks/useDebounce';
import usePageTitle from '../../hooks/usePageTitle';
import { useAuth } from '../../context/AuthContext';
import { deleteUser, getUsers, updateUserRole } from '../../api/adminApi';
import { getErrorMessage } from '../../api/client';
import { formatDate } from '../../utils/format';

export default function AdminUsers() {
  usePageTitle('Manage users');
  const { user: me } = useAuth();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const debounced = useDebounce(search);
  const [busyId, setBusyId] = useState(null);
  const [target, setTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [actionError, setActionError] = useState('');
  const { data, meta, loading, error, refetch } = useFetch((signal) => getUsers({ page, limit: 10, search: debounced }, signal), [page, debounced]);

  const changeRole = async (id, role) => {
    setBusyId(id);
    setActionError('');
    try {
      await updateUserRole(id, role);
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
      await deleteUser(target._id);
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
    { header: 'Name', render: (u) => <span className="font-medium">{u.name}{u._id === me?._id && <span className="ml-2 text-sm font-normal text-stone">(you)</span>}</span> },
    { header: 'Email', render: (u) => u.email },
    { header: 'Joined', render: (u) => formatDate(u.createdAt) },
    {
      header: 'Role',
      render: (u) => (
        <select aria-label={`Role for ${u.name}`} value={u.role} disabled={busyId === u._id || u._id === me?._id} onChange={(e) => changeRole(u._id, e.target.value)} className="border border-line bg-white px-2 py-1.5 text-sm disabled:opacity-60">
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
      ),
    },
    {
      header: 'Actions',
      render: (u) =>
        u._id === me?._id ? null : (
          <button onClick={() => setTarget(u)} aria-label={`Delete ${u.name}`} className="p-2 text-red-800 hover:text-red-600"><Trash2 className="h-4 w-4" /></button>
        ),
    },
  ];

  return (
    <>
      <PageHeader title="Users" text="Manage accounts and roles." />
      <div className="mb-6 flex max-w-md items-center gap-3 border border-line bg-white px-4">
        <Search className="h-4 w-4 text-stone" aria-hidden="true" />
        <label htmlFor="admin-user-search" className="sr-only">Search users</label>
        <input id="admin-user-search" type="search" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Search by name or email" className="w-full bg-transparent py-3 outline-none" />
      </div>
      <div className="mb-4"><FormMessage>{actionError}</FormMessage></div>
      <DataTable caption="Users" columns={columns} rows={data} loading={loading} error={error} onRetry={refetch} emptyTitle="No users found" emptyText={debounced ? 'Try a different search.' : undefined} />
      {!loading && !error && <Pagination page={page} totalPages={meta?.totalPages ?? 1} onChange={setPage} />}
      <ConfirmDialog open={Boolean(target)} title="Delete this user?" message={target ? `${target.name} (${target.email}) will lose access and their saved data will be removed.` : ''} loading={deleting} onConfirm={confirmDelete} onCancel={() => setTarget(null)} />
    </>
  );
}
