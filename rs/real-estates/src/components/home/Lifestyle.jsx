import SectionHeading from '../common/SectionHeading';
import SmartImage from '../common/SmartImage';
import { LIFESTYLE } from '../../content/site';

export default function Lifestyle() {
  return (
    <section aria-labelledby="lifestyle-title" className="section-y">
      <div className="container-x">
        <SectionHeading title={<span id="lifestyle-title">Choose how you want to live</span>} text="Every address has its own pace. Tell us yours and we will narrow the search." />
        <ul className="grid gap-10 md:grid-cols-3">
          {LIFESTYLE.map((item, index) => (
            <li key={item.title} className={index === 1 ? 'md:mt-16' : index === 2 ? 'md:mt-32' : ''}>
              <div className="aspect-[3/4] overflow-hidden bg-sand">
                <SmartImage src={item.image} alt="" className="h-full w-full object-cover" />
              </div>
              <h3 className="mt-6 text-3xl">{item.title}</h3>
              <p className="mt-3 max-w-sm leading-relaxed text-stone">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
