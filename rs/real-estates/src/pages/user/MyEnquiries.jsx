import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../../components/dashboard/PageHeader';
import DataTable from '../../components/dashboard/DataTable';
import Pagination from '../../components/common/Pagination';
import StatusBadge from '../../components/common/StatusBadge';
import Button from '../../components/common/Button';
import useFetch from '../../hooks/useFetch';
import usePageTitle from '../../hooks/usePageTitle';
import { getMyEnquiries } from '../../api/enquiryApi';
import { formatDate } from '../../utils/format';

export default function MyEnquiries() {
  usePageTitle('My enquiries');
  const [page, setPage] = useState(1);
  const { data, meta, loading, error, refetch } = useFetch((signal) => getMyEnquiries({ page, limit: 10 }, signal), [page]);

  const columns = [
    { header: 'Sent', render: (e) => formatDate(e.createdAt) },
    {
      header: 'About',
      render: (e) =>
        e.property ? <Link className="text-link" to={`/properties/${e.property.slug ?? e.property._id}`}>{e.property.title}</Link>
        : e.project ? <Link className="text-link" to={`/projects/${e.project.slug ?? e.project._id}`}>{e.project.name}</Link>
        : 'General enquiry',
    },
    { header: 'Message', render: (e) => <p className="max-w-xs line-clamp-2 text-stone">{e.message}</p> },
    { header: 'Status', render: (e) => <StatusBadge value={e.status} /> },
  ];

  return (
    <>
      <PageHeader title="My enquiries" text="Messages you have sent and where they stand." />
      <DataTable
        caption="My enquiries"
        columns={columns}
        rows={data}
        loading={loading}
        error={error}
        onRetry={refetch}
        emptyTitle="No enquiries yet"
        emptyText="When you contact us about a property, it will appear here."
        emptyAction={<Button as={Link} to="/properties">Browse properties</Button>}
      />
      {!loading && !error && <Pagination page={page} totalPages={meta?.totalPages ?? 1} onChange={setPage} />}
    </>
  );
}
