import { Link } from 'react-router-dom';
import PageHeader from '../../components/dashboard/PageHeader';
import useFetch from '../../hooks/useFetch';
import usePageTitle from '../../hooks/usePageTitle';
import { useWishlist } from '../../context/WishlistContext';
import { getSaved } from '../../api/userApi';
import { getMyEnquiries } from '../../api/enquiryApi';
import { getMyBookings } from '../../api/bookingApi';

function Tile({ to, label, value, loading }) {
  return (
    <Link to={to} className="group border border-line bg-white p-6 transition-colors hover:border-ink">
      <p className="font-display text-5xl text-gold-deep">{loading ? '...' : value ?? '-'}</p>
      <p className="mt-2 text-stone group-hover:text-ink">{label}</p>
    </Link>
  );
}

export default function Overview() {
  usePageTitle('My dashboard');
  const wishlist = useWishlist();
  const saved = useFetch((signal) => getSaved({ limit: 1 }, signal), []);
  const enquiries = useFetch((signal) => getMyEnquiries({ limit: 1 }, signal), []);
  const visits = useFetch((signal) => getMyBookings({ limit: 1 }, signal), []);

  return (
    <>
      <PageHeader title="Overview" text="Everything you have saved, asked about and booked." />
      <div className="grid gap-4 sm:grid-cols-2">
        <Tile to="/dashboard/saved" label="Saved properties" value={saved.meta?.total} loading={saved.loading} />
        <Tile to="/dashboard/wishlist" label="Wishlist" value={wishlist.items.length} loading={wishlist.loading} />
        <Tile to="/dashboard/enquiries" label="Enquiries sent" value={enquiries.meta?.total} loading={enquiries.loading} />
        <Tile to="/dashboard/visits" label="Scheduled visits" value={visits.meta?.total} loading={visits.loading} />
      </div>
    </>
  );
}
