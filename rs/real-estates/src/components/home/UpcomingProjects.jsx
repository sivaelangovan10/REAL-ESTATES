import { Link } from 'react-router-dom';
import SectionHeading from '../common/SectionHeading';
import SmartImage from '../common/SmartImage';
import Skeleton from '../common/Skeleton';
import { ErrorState } from '../common/StateViews';
import useFetch from '../../hooks/useFetch';
import { getProjects } from '../../api/projectApi';
import { formatDate, formatPrice, locationLabel } from '../../utils/format';

export default function UpcomingProjects() {
  const { data, loading, error, refetch } = useFetch((signal) => getProjects({ status: 'upcoming', limit: 4 }, signal), []);

  return (
    <section aria-labelledby="upcoming-title" className="section-y bg-ink text-ivory">
      <div className="container-x">
        <SectionHeading
          light
          title={<span id="upcoming-title">Coming soon</span>}
          text="Register your interest early to see floor plans and pricing before public release."
          linkTo="/projects"
          linkLabel="Register interest"
        />

        {loading && (
          <div role="status" aria-label="Loading" className="divide-y divide-white/15 border-y border-white/15">
            {[0, 1, 2].map((i) => <div key={i} className="py-8"><Skeleton className="h-16 w-full bg-white/10" /></div>)}
          </div>
        )}
        {!loading && error && <ErrorState message={error} onRetry={refetch} className="!bg-transparent text-ivory" />}
        {!loading && !error && (!data || data.length === 0) && (
          <p className="border-y border-white/15 py-10 text-ivory/70">No launches are scheduled at the moment. Check back soon.</p>
        )}
        {!loading && !error && data?.length > 0 && (
          <ul className="divide-y divide-white/15 border-y border-white/15">
            {data.map((project) => (
              <li key={project._id}>
                <Link to={`/projects/${project.slug ?? project._id}`} className="group grid items-center gap-5 py-7 md:grid-cols-[8rem_1fr_auto_auto] md:gap-10">
                  <div className="relative hidden aspect-[4/3] overflow-hidden bg-white/10 md:block">
                    <SmartImage src={project.heroImage} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  </div>
                  <div>
                    <h3 className="text-3xl transition-colors group-hover:text-gold md:text-4xl">{project.name}</h3>
                    <p className="mt-1 text-ivory/60">{locationLabel(project.location)}</p>
                  </div>
                  <p className="text-ivory/80">{project.completionDate ? `Handover ${formatDate(project.completionDate, { month: 'long', year: 'numeric' })}` : 'Date to be announced'}</p>
                  <p className="font-medium text-gold">{project.startingPrice ? `From ${formatPrice(project.startingPrice, project.currency)}` : 'Pricing soon'}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
