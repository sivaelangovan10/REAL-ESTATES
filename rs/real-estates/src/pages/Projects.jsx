import ProjectSection from '../components/project/ProjectSection';
import usePageTitle from '../hooks/usePageTitle';

const SECTIONS = [
  { id: 'ongoing', status: 'ongoing', title: 'Ongoing projects', text: 'Under construction and open for reservations.', emptyText: 'No developments are currently on sale.' },
  { id: 'upcoming', status: 'upcoming', title: 'Upcoming developments', text: 'Announced and in design. Register early for priority access.', emptyText: 'No launches are scheduled right now.' },
  { id: 'completed', status: 'completed', title: 'Completed projects', text: 'Delivered, occupied and managed by our team.', emptyText: 'Completed projects will appear here.' },
];

export default function Projects() {
  usePageTitle('Developments');
  return (
    <div className="container-x pb-20 pt-12 md:pt-16">
      <header className="max-w-3xl">
        <h1 className="text-5xl leading-none md:text-7xl">Developments</h1>
        <p className="mt-5 text-lg leading-relaxed text-stone">Every project is designed in-house and built to the same standard, from the first tower to the latest community.</p>
      </header>

      <nav aria-label="Project categories" className="sticky top-20 z-10 -mx-5 mt-10 flex gap-8 border-b border-line bg-ivory/95 px-5 backdrop-blur md:-mx-10 md:px-10 lg:-mx-16 lg:px-16">
        {SECTIONS.map((section) => (
          <a key={section.id} href={`#${section.id}`} className="border-b-2 border-transparent py-4 text-[0.95rem] hover:border-gold">
            {section.title}
          </a>
        ))}
      </nav>

      <div className="divide-y divide-line">
        {SECTIONS.map((section) => (
          <ProjectSection key={section.id} {...section} />
        ))}
      </div>
    </div>
  );
}
