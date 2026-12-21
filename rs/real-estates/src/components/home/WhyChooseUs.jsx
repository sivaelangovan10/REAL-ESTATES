import { WHY_US } from '../../content/site';

export default function WhyChooseUs() {
  return (
    <section aria-labelledby="why-title" className="section-y border-y border-line bg-sand/50">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="why-title" className="text-4xl leading-[1.05] md:text-6xl">Why people choose REAL ESTATES</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-stone">
            Buying a home is a long decision. We keep it clear, documented and personal.
          </p>
        </div>
        <dl className="divide-y divide-line border-y border-line lg:col-span-7">
          {WHY_US.map((item) => (
            <div key={item.title} className="grid gap-2 py-7 md:grid-cols-[14rem_1fr] md:gap-10">
              <dt className="font-display text-2xl">{item.title}</dt>
              <dd className="leading-relaxed text-stone">{item.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
