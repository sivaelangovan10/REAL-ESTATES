import { Link } from 'react-router-dom';
import SmartImage from '../components/common/SmartImage';
import Button from '../components/common/Button';
import usePageTitle from '../hooks/usePageTitle';
import { ABOUT, ABOUT_IMAGE } from '../content/site';
import { initials } from '../utils/format';

export default function About() {
  usePageTitle('About');
  return (
    <>
      <section className="container-x pb-16 pt-12 md:pt-16">
        <h1 className="max-w-4xl text-5xl leading-[1.02] md:text-8xl">Built on a simple idea: fewer homes, done properly</h1>
        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <p className="text-xl leading-relaxed text-stone lg:col-span-6 lg:col-start-7">{ABOUT.intro}</p>
        </div>
      </section>

      <div className="relative h-[50vh] min-h-[22rem] overflow-hidden bg-sand">
        <SmartImage src={ABOUT_IMAGE} alt="A REAL ESTATES tower rising above the city" className="h-full w-full object-cover" />
      </div>

      <section aria-label="Vision and mission" className="container-x section-y grid gap-14 md:grid-cols-2">
        <div>
          <h2 className="text-4xl md:text-5xl">Our vision</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-stone">{ABOUT.vision}</p>
        </div>
        <div>
          <h2 className="text-4xl md:text-5xl">Our mission</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-stone">{ABOUT.mission}</p>
        </div>
      </section>

      <section aria-labelledby="achievements-title" className="bg-ink py-20 text-ivory md:py-24">
        <div className="container-x">
          <h2 id="achievements-title" className="mb-12 text-4xl md:text-5xl">Our track record</h2>
          <dl className="grid grid-cols-2 gap-y-10 lg:grid-cols-4">
            {ABOUT.achievements.map((item) => (
              <div key={item.label} className="border-l border-gold/50 pl-6">
                <dd className="font-display text-5xl text-gold md:text-6xl">{item.value}</dd>
                <dt className="mt-2 text-ivory/70">{item.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="leadership-title" className="container-x section-y">
        <h2 id="leadership-title" className="mb-12 text-4xl md:text-5xl">Leadership</h2>
        <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT.leadership.map((person) => (
            <li key={person.name}>
              <div aria-hidden="true" className="grid aspect-[4/5] place-items-center bg-sand font-display text-6xl text-gold-deep">{initials(person.name)}</div>
              <h3 className="mt-5 text-2xl">{person.name}</h3>
              <p className="mt-1 text-gold-deep">{person.role}</p>
              <p className="mt-3 text-stone">{person.bio}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-line py-20 text-center">
        <div className="container-x">
          <h2 className="text-4xl md:text-5xl">Talk to an advisor</h2>
          <p className="mx-auto mt-4 max-w-md text-lg text-stone">Tell us what you are looking for and we will arrange viewings.</p>
          <Button as={Link} to="/contact" size="lg" className="mt-8">Contact us</Button>
        </div>
      </section>
    </>
  );
}
