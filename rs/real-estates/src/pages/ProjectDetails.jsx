import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, MapPin } from 'lucide-react';
import EnquiryForm from '../components/property/EnquiryForm';
import PropertyGrid from '../components/property/PropertyGrid';
import MapPlaceholder from '../components/common/MapPlaceholder';
import SmartImage from '../components/common/SmartImage';
import StatusBadge from '../components/common/StatusBadge';
import Skeleton from '../components/common/Skeleton';
import Button from '../components/common/Button';
import { EmptyState, ErrorState } from '../components/common/StateViews';
import useFetch from '../hooks/useFetch';
import usePageTitle from '../hooks/usePageTitle';
import { getProject } from '../api/projectApi';
import { getProperties } from '../api/propertyApi';
import { formatDate, formatPrice, locationLabel } from '../utils/format';

function ProjectHomes({ project }) {
  const { data, loading, error, refetch } = useFetch((signal) => getProperties({ project: project._id, limit: 6 }, signal), [project._id]);
  if (!loading && !error && (!data || data.length === 0)) return null;
  return (
    <section aria-labelledby="homes-title" className="border-t border-line py-20">
      <div className="container-x">
        <h2 id="homes-title" className="mb-10 text-4xl md:text-5xl">Residences in {project.name}</h2>
        <PropertyGrid properties={data} loading={loading} error={error} onRetry={refetch} skeletonCount={3} />
      </div>
    </section>
  );
}

export default function ProjectDetails() {
  const { slug } = useParams();
  const { data: project, loading, error, status, refetch } = useFetch((signal) => getProject(slug, signal), [slug]);
  usePageTitle(project?.name ?? 'Development');

  if (loading) return <div className="container-x py-10" role="status" aria-label="Loading development"><Skeleton className="h-[60vh] w-full" /><Skeleton className="mt-8 h-10 w-1/2" /></div>;
  if (status === 404) return <div className="container-x py-20"><EmptyState title="Development not found" action={<Button as={Link} to="/projects">All developments</Button>} /></div>;
  if (error) return <div className="container-x py-20"><ErrorState message={error} onRetry={refetch} /></div>;
  if (!project) return null;

  const facts = [
    { label: 'Location', value: locationLabel(project.location) },
    { label: 'Handover', value: project.completionDate ? formatDate(project.completionDate, { month: 'long', year: 'numeric' }) : null },
    { label: 'Starting price', value: project.startingPrice ? formatPrice(project.startingPrice, project.currency) : null },
    { label: 'Residences', value: project.unitTypes?.length ? project.unitTypes.join(', ') : null },
  ].filter((fact) => fact.value);

  return (
    <article>
      <header className="relative flex min-h-[70svh] items-end overflow-hidden bg-ink text-white">
        <SmartImage src={project.heroImage} alt="" loading="eager" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30" aria-hidden="true" />
        <div className="container-x relative pb-12 pt-32">
          <Link to="/projects" className="mb-6 inline-flex items-center gap-2 text-sm text-white/80 hover:text-white">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> All developments
          </Link>
          <div className="mb-4"><StatusBadge value={project.status} /></div>
          <h1 className="text-5xl leading-none md:text-8xl">{project.name}</h1>
          {project.tagline && <p className="mt-5 max-w-xl text-xl text-white/85">{project.tagline}</p>}
        </div>
      </header>

      <div className="container-x grid gap-16 py-16 lg:grid-cols-[1fr_24rem] xl:grid-cols-[1fr_26rem]">
        <div className="space-y-16">
          {facts.length > 0 && (
            <dl className="grid gap-y-6 border-y border-line py-8 sm:grid-cols-2">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-sm text-stone">{fact.label}</dt>
                  <dd className="mt-1 font-display text-2xl">{fact.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {project.status === 'ongoing' && typeof project.progress === 'number' && (
            <section aria-labelledby="progress-title">
              <h2 id="progress-title" className="text-3xl md:text-4xl">Construction progress</h2>
              <div className="mt-6 h-2 bg-sand" role="progressbar" aria-valuenow={project.progress} aria-valuemin={0} aria-valuemax={100} aria-label="Construction progress">
                <div className="h-full bg-gold" style={{ width: `${Math.min(100, Math.max(0, project.progress))}%` }} />
              </div>
              <p className="mt-3 text-stone">{project.progress}% complete</p>
            </section>
          )}

          <section aria-labelledby="overview-title">
            <h2 id="overview-title" className="text-3xl md:text-4xl">Overview</h2>
            <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-stone">
              {(project.description ?? '').split(/\n+/).filter(Boolean).map((text, i) => <p key={i}>{text}</p>)}
            </div>
          </section>

          {project.amenities?.length > 0 && (
            <section aria-labelledby="proj-amenities-title">
              <h2 id="proj-amenities-title" className="text-3xl md:text-4xl">Amenities</h2>
              <ul className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {project.amenities.map((item) => (
                  <li key={item} className="flex items-center gap-3"><Check className="h-4 w-4 text-gold-deep" aria-hidden="true" /> {item}</li>
                ))}
              </ul>
            </section>
          )}

          {project.gallery?.length > 0 && (
            <section aria-labelledby="gallery-title">
              <h2 id="gallery-title" className="text-3xl md:text-4xl">Gallery</h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {project.gallery.map((image, i) => (
                  <li key={image.url + i} className={`overflow-hidden bg-sand ${i === 0 ? 'sm:col-span-2' : ''}`}>
                    <SmartImage src={image.url} alt={image.alt || `${project.name}, image ${i + 1}`} className="aspect-[16/10] w-full object-cover" />
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section aria-labelledby="proj-location-title">
            <h2 id="proj-location-title" className="flex items-center gap-3 text-3xl md:text-4xl"><MapPin className="h-6 w-6 text-gold-deep" aria-hidden="true" /> Location</h2>
            <MapPlaceholder label={locationLabel(project.location)} className="mt-6" />
          </section>
        </div>

        <aside aria-label="Register interest" className="lg:sticky lg:top-28 lg:self-start">
          <div className="border border-line bg-white p-6 md:p-8">
            <h2 className="text-3xl">Register interest</h2>
            <p className="mb-6 mt-2 text-stone">Receive floor plans, pricing and payment plans.</p>
            <EnquiryForm projectId={project._id} subjectLabel={project.name} submitLabel="Register interest" />
          </div>
        </aside>
      </div>

      <ProjectHomes project={project} />
    </article>
  );
}
