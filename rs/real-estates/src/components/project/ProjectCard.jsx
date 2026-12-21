import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import SmartImage from '../common/SmartImage';
import StatusBadge from '../common/StatusBadge';
import { formatDate, formatPrice, locationLabel } from '../../utils/format';

export default function ProjectCard({ project, variant = 'default' }) {
  const href = `/projects/${project.slug ?? project._id}`;
  const wide = variant === 'wide';

  return (
    <article className="group">
      <Link to={href} className={wide ? 'grid gap-6 md:grid-cols-5 md:gap-10' : 'block'}>
        <div className={`relative overflow-hidden bg-sand ${wide ? 'aspect-[16/10] md:col-span-3' : 'aspect-[4/3]'}`}>
          <SmartImage src={project.heroImage} alt={project.name} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        </div>
        <div className={wide ? 'flex flex-col justify-center md:col-span-2' : 'pt-5'}>
          <div className="flex items-center gap-3">
            <StatusBadge value={project.status} />
            {project.completionDate && <span className="text-sm text-stone">Handover {formatDate(project.completionDate, { month: 'long', year: 'numeric' })}</span>}
          </div>
          <h3 className={`mt-3 leading-tight ${wide ? 'text-3xl md:text-5xl' : 'text-2xl'}`}>{project.name}</h3>
          <p className="mt-2 flex items-center gap-1.5 text-sm text-stone">
            <MapPin className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
            {locationLabel(project.location)}
          </p>
          {project.tagline && <p className="mt-4 max-w-md text-stone">{project.tagline}</p>}
          {project.startingPrice ? (
            <p className="mt-4 text-lg font-medium text-gold-deep">From {formatPrice(project.startingPrice, project.currency)}</p>
          ) : null}
        </div>
      </Link>
    </article>
  );
}
