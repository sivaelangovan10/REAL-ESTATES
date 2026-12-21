import { Link } from 'react-router-dom';
import PageHeader from '../../components/dashboard/PageHeader';
import StatusBadge from '../../components/common/StatusBadge';
import Skeleton from '../../components/common/Skeleton';
import { ErrorState } from '../../components/common/StateViews';
import useFetch from '../../hooks/useFetch';
import usePageTitle from '../../hooks/usePageTitle';
import { getStats } from '../../api/adminApi';
import { formatDate, formatNumber } from '../../utils/format';

export default function AdminStats() {
  usePageTitle('Admin statistics');
  const { data, loading, error, refetch } = useFetch((signal) => getStats(signal), []);

  const stats = data
    ? [
        { label: 'Properties', value: data.properties, to: '/admin/properties' },
        { label: 'Projects', value: data.projects, to: '/admin/projects' },
        { label: 'Users', value: data.users, to: '/admin/users' },
        { label: 'New enquiries', value: data.newEnquiries, to: '/admin/enquiries' },
        { label: 'Pending bookings', value: data.pendingBookings, to: '/admin/bookings' },
      ]
    : [];

  return (
    <>
      <PageHeader title="Statistics" text="A snapshot of listings, people and requests." />
      {error && <ErrorState message={error} onRetry={refetch} />}
      {loading && <div role="status" aria-label="Loading" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-32" />)}</div>}
      {data && (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {stats.map((stat) => (
              <Link key={stat.label} to={stat.to} className="border border-line bg-white p-6 transition-colors hover:border-ink">
                <p className="font-display text-5xl text-gold-deep">{formatNumber(stat.value)}</p>
                <p className="mt-2 text-stone">{stat.label}</p>
              </Link>
            ))}
          </div>

          <div className="mt-14 grid gap-12 xl:grid-cols-2">
            <section aria-labelledby="recent-enq">
              <h2 id="recent-enq" className="mb-4 text-3xl">Recent enquiries</h2>
              {data.recentEnquiries?.length ? (
                <ul className="divide-y divide-line border-y border-line">
                  {data.recentEnquiries.map((enquiry) => (
                    <li key={enquiry._id} className="flex items-start justify-between gap-4 py-4">
                      <div className="min-w-0">
                        <p className="font-medium">{enquiry.name}</p>
                        <p className="truncate text-sm text-stone">{enquiry.message}</p>
                      </div>
                      <div className="shrink-0 text-right"><StatusBadge value={enquiry.status} /><p className="mt-1 text-xs text-stone">{formatDate(enquiry.createdAt)}</p></div>
                    </li>
                  ))}
                </ul>
              ) : <p className="border-y border-line py-6 text-stone">No enquiries yet.</p>}
            </section>

            <section aria-labelledby="recent-book">
              <h2 id="recent-book" className="mb-4 text-3xl">Recent bookings</h2>
              {data.recentBookings?.length ? (
                <ul className="divide-y divide-line border-y border-line">
                  {data.recentBookings.map((booking) => (
                    <li key={booking._id} className="flex items-start justify-between gap-4 py-4">
                      <div className="min-w-0">
                        <p className="truncate font-medium">{booking.property?.title ?? 'Property removed'}</p>
                        <p className="text-sm text-stone">{booking.user?.name} on {formatDate(booking.date)} at {booking.timeSlot}</p>
                      </div>
                      <StatusBadge value={booking.status} />
                    </li>
                  ))}
                </ul>
              ) : <p className="border-y border-line py-6 text-stone">No bookings yet.</p>}
            </section>
          </div>
        </>
      )}
    </>
  );
}
