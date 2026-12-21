import ProjectCard from '../project/ProjectCard';
import SectionHeading from '../common/SectionHeading';
import Skeleton from '../common/Skeleton';
import { EmptyState, ErrorState } from '../common/StateViews';
import useFetch from '../../hooks/useFetch';
import { getProjects } from '../../api/projectApi';

export default function ExclusiveDevelopments() {
  const { data, loading, error, refetch } = useFetch((signal) => getProjects({ status: 'ongoing', limit: 3 }, signal), []);

  return (
    <section aria-labelledby="developments-title" className="section-y bg-white">
      <div className="container-x">
        <SectionHeading
          title={<span id="developments-title">Exclusive developments</span>}
          text="Communities we are building now, with limited residences released in phases."
          linkTo="/projects"
          linkLabel="All developments"
        />

        {loading && (
          <div role="status" aria-label="Loading" className="space-y-16">
            {[0, 1].map((i) => (
              <div key={i} className="grid gap-10 md:grid-cols-5">
                <Skeleton className="aspect-[16/10] md:col-span-3" />
                <div className="space-y-4 md:col-span-2"><Skeleton className="h-5 w-24" /><Skeleton className="h-12 w-4/5" /><Skeleton className="h-5 w-2/3" /></div>
              </div>
            ))}
          </div>
        )}
        {!loading && error && <ErrorState message={error} onRetry={refetch} />}
        {!loading && !error && (!data || data.length === 0) && <EmptyState title="No developments on sale right now" text="Upcoming launches appear below." />}
        {!loading && !error && data?.length > 0 && (
          <ul className="space-y-20">
            {data.map((project) => (
              <li key={project._id}>
                <ProjectCard project={project} variant="wide" />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
