import ProjectCard from './ProjectCard';
import { CardGridSkeleton } from '../common/Skeleton';
import { EmptyState, ErrorState } from '../common/StateViews';
import useFetch from '../../hooks/useFetch';
import { getProjects } from '../../api/projectApi';

export default function ProjectSection({ id, status, title, text, emptyText }) {
  const { data, loading, error, refetch } = useFetch((signal) => getProjects({ status, limit: 12 }, signal), [status]);

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-32 py-16 md:py-20">
      <div className="mb-10 max-w-2xl">
        <h2 id={`${id}-title`} className="text-4xl md:text-5xl">{title}</h2>
        <p className="mt-4 text-lg text-stone">{text}</p>
      </div>
      {loading && <CardGridSkeleton count={3} />}
      {!loading && error && <ErrorState message={error} onRetry={refetch} />}
      {!loading && !error && (!data || data.length === 0) && <EmptyState title="Nothing here yet" text={emptyText} />}
      {!loading && !error && data?.length > 0 && (
        <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((project) => (
            <li key={project._id}><ProjectCard project={project} /></li>
          ))}
        </ul>
      )}
    </section>
  );
}
