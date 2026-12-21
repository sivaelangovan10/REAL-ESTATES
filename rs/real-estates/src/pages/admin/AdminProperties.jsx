
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Pencil, Plus, Search, Trash2 } from 'lucide-react';

import PageHeader from '../../components/dashboard/PageHeader';
import DataTable from '../../components/dashboard/DataTable';
import Pagination from '../../components/common/Pagination';
import StatusBadge from '../../components/common/StatusBadge';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import FormMessage from '../../components/common/FormMessage';
import Button from '../../components/common/Button';
import SmartImage from '../../components/common/SmartImage';

import useFetch from '../../hooks/useFetch';
import useDebounce from '../../hooks/useDebounce';
import usePageTitle from '../../hooks/usePageTitle';

import { deleteProperty, getProperties } from '../../api/propertyApi';
import { getErrorMessage } from '../../api/client';
import {
  formatPrice,
  locationLabel,
  titleCase
} from '../../utils/format';

export default function AdminProperties() {
  usePageTitle('Manage properties');

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const debounced = useDebounce(search);

  const [target, setTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [actionError, setActionError] = useState('');

  const {
    data,
    meta,
    loading,
    error,
    refetch
  } = useFetch(
    (signal) =>
      getProperties(
        {
          search: debounced,
          page,
          limit: 10,
          sort: 'newest',
          includeAll: true
        },
        signal
      ),
    [debounced, page]
  );

  const confirmDelete = async () => {
    setDeleting(true);
    setActionError('');

    try {
      await deleteProperty(target._id);
      setTarget(null);

      if (data?.length === 1 && page > 1) {
        setPage(page - 1);
      } else {
        refetch();
      }
    } catch (err) {
      setTarget(null);
      setActionError(getErrorMessage(err));
    } finally {
      setDeleting(false);
    }
  };

  const columns = [
    {
      header: 'Property',
      render: (p) => (
        <div className="flex items-center gap-3">
          <SmartImage
            src={p.images?.[0]?.url}
            alt=""
            className="h-12 w-16 shrink-0 object-cover"
          />

          <div className="min-w-0">
            <p className="font-medium">{p.title}</p>
            <p className="text-sm text-stone">
              {locationLabel(p.location)}
            </p>
          </div>
        </div>
      )
    },
    {
      header: 'Type',
      render: (p) => titleCase(p.propertyType ?? '')
    },
    {
      header: 'Price',
      render: (p) => formatPrice(p.price, p.currency)
    },
    {
      header: 'Status',
      render: (p) => <StatusBadge value={p.status} />
    },
    {
      header: 'Actions',
      render: (p) => (
        <div className="flex items-center gap-1">
          <Link
            to={`/admin/properties/${p._id}/edit`}
            aria-label={`Edit ${p.title}`}
            className="p-2 hover:text-gold-deep"
          >
            <Pencil className="h-4 w-4" />
          </Link>

          <button
            onClick={() => setTarget(p)}
            aria-label={`Delete ${p.title}`}
            className="p-2 text-red-800 hover:text-red-600"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      )
    }
  ];

  return (
    <>
      <PageHeader
        title="Properties"
        text="Add, edit and remove listings."
        action={
          <Button as={Link} to="/admin/properties/new">
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add property
          </Button>
        }
      />

      <div className="mb-6 flex max-w-md items-center gap-3 border border-line bg-white px-4">
        <Search
          className="h-4 w-4 text-stone"
          aria-hidden="true"
        />

        <label
          htmlFor="admin-prop-search"
          className="sr-only"
        >
          Search properties
        </label>

        <input
          id="admin-prop-search"
          type="search"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          placeholder="Search by title or area"
          className="w-full bg-transparent py-3 outline-none"
        />
      </div>

      <div className="mb-4">
        <FormMessage>{actionError}</FormMessage>
      </div>

      <DataTable
        caption="Properties"
        columns={columns}
        rows={data}
        loading={loading}
        error={error}
        onRetry={refetch}
        emptyTitle="No properties found"
        emptyText={
          debounced
            ? 'Try a different search.'
            : 'Add your first listing to get started.'
        }
      />

      {!loading && !error && (
        <Pagination
          page={page}
          totalPages={meta?.totalPages ?? 1}
          onChange={setPage}
        />
      )}

      <ConfirmDialog
        open={Boolean(target)}
        title="Delete this property?"
        message={
          target
            ? `"${target.title}" will be permanently removed, along with its enquiries and bookings.`
            : ''
        }
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setTarget(null)}
      />
    </>
  );
}
